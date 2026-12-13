import { createHash } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import {
  adminBasePath,
  adminConfigured,
  sessionCookieOptions,
} from "@/lib/admin/config";
export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const base = adminBasePath();
  if (path === "/admin" || path.startsWith("/admin/"))
    return new NextResponse(null, { status: 404 });
  if (!base || !(path === base || path.startsWith(base + "/")))
    return NextResponse.next();
  if (!adminConfigured()) return new NextResponse(null, { status: 404 });
  let response = NextResponse.next({ request });
  const client = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (entries) => {
          entries.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          entries.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, {
              ...sessionCookieOptions(base),
              ...(options.maxAge === 0 ? { maxAge: 0 } : {}),
            }),
          );
        },
      },
    },
  );
  const {
    data: { user },
  } = await client.auth.getUser();
  let active = false;
  if (
    user &&
    user.id === process.env.ADMIN_USER_ID &&
    request.cookies.get("portfolio-admin-visit")?.value
  ) {
    const { data: claims } = await client.auth.getClaims();
    const service = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
    const { data: lease } = await service
      .from("admin_sessions")
      .select("last_activity_at")
      .eq("session_id", String(claims?.claims.session_id ?? ""))
      .eq("user_id", user.id)
      .eq(
        "proof_hash",
        createHash("sha256")
          .update(request.cookies.get("portfolio-admin-visit")!.value)
          .digest("hex"),
      )
      .single();
    active = Boolean(
      lease && Date.now() - Date.parse(lease.last_activity_at) < 900000,
    );
  }

  if (
    !active &&
    path !== base + "/login" &&
    path !== base + "/activity" &&
    path !== base + "/logout"
  ) {
    const redirect = NextResponse.redirect(
      new URL(base + "/login", request.url),
    );
    response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
    response = redirect;
  }
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
