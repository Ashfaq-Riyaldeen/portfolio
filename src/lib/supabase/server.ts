import { adminBasePath, sessionCookieOptions } from "@/lib/admin/config";
import { createServerClient } from "@supabase/ssr";
import { cookies, headers } from "next/headers";

/**
 * Cookie-aware Supabase client for the admin area (server components,
 * server actions, route handlers). Requests run as the signed-in admin,
 * so the database's admin-write policies apply.
 */
export async function createAuthClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, {
                ...sessionCookieOptions(adminBasePath()),
                ...(options.maxAge === 0 ? { maxAge: 0 } : {}),
              }),
            );
          } catch {
            // Called from a Server Component, where cookies are read-only.
            // Safe to ignore — src/proxy.ts refreshes the session cookie.
          }
        },
      },
    },
  );
}

export async function createSupabaseServerClient() {
  const { requireAdminSession } = await import("@/lib/admin/session");
  return (
    await requireAdminSession(Boolean((await headers()).get("next-action")))
  ).client;
}
