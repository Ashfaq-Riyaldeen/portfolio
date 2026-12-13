import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { createAuthClient } from "@/lib/supabase/server";
import {
  ADMIN_PROOF_COOKIE,
  ADMIN_IDLE_SECONDS,
  adminBasePath,
  adminConfigured,
  sessionCookieOptions,
} from "./config";

function maintenanceClient() {
  if (!adminConfigured()) throw new Error("Admin access is not configured.");
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
const hash = (value: string) =>
  createHash("sha256").update(value).digest("hex");
export async function startAdminSession(
  client: Awaited<ReturnType<typeof createAuthClient>>,
) {
  const { data, error } = await client.auth.getClaims();
  const claims = data?.claims;
  if (
    error ||
    claims?.sub !== process.env.ADMIN_USER_ID ||
    typeof claims?.session_id !== "string"
  )
    throw new Error("Unable to establish an admin session.");
  const proof = randomBytes(32).toString("base64url");
  const { error: saveError } = await maintenanceClient()
    .from("admin_sessions")
    .insert({
      session_id: claims.session_id,
      user_id: claims.sub,
      proof_hash: hash(proof),
      last_activity_at: new Date().toISOString(),
    });
  if (saveError)
    throw new Error(
      "Unable to establish an admin session. Check the session migration.",
    );
  (await cookies()).set(
    ADMIN_PROOF_COOKIE,
    proof,
    sessionCookieOptions(adminBasePath()),
  );
}
export async function requireAdminSession(touch = false) {
  if (!adminConfigured()) throw new Error("Admin access is not configured.");
  const proof = (await cookies()).get(ADMIN_PROOF_COOKIE)?.value;
  if (!proof) throw new Error("Session expired. Sign in again.");
  const client = await createAuthClient();
  const {
    data: { user },
    error,
  } = await client.auth.getUser();
  const { data } = await client.auth.getClaims();
  const sessionId = data?.claims.session_id;
  if (
    error ||
    !user ||
    user.id !== process.env.ADMIN_USER_ID ||
    typeof sessionId !== "string"
  )
    throw new Error("Session expired. Sign in again.");
  const service = maintenanceClient();
  const { data: row, error: lookupError } = await service
    .from("admin_sessions")
    .select("proof_hash,last_activity_at")
    .eq("session_id", sessionId)
    .eq("user_id", user.id)
    .single();
  const actual = Buffer.from(hash(proof));
  const expected = Buffer.from(row?.proof_hash ?? "");
  if (
    lookupError ||
    actual.length !== expected.length ||
    !timingSafeEqual(actual, expected) ||
    Date.now() - Date.parse(row.last_activity_at) >= ADMIN_IDLE_SECONDS * 1000
  )
    throw new Error("Session expired. Sign in again.");
  if (touch) {
    const { data: updated, error: updateError } = await service
      .from("admin_sessions")
      .update({ last_activity_at: new Date().toISOString() })
      .eq("session_id", sessionId)
      .gt(
        "last_activity_at",
        new Date(Date.now() - ADMIN_IDLE_SECONDS * 1000).toISOString(),
      )
      .select("session_id")
      .single();
    if (updateError || !updated)
      throw new Error("Session expired. Sign in again.");
  }
  return { client, sessionId };
}
export async function endAdminSession() {
  const client = await createAuthClient();
  const { data } = await client.auth.getClaims();
  const proof = (await cookies()).get(ADMIN_PROOF_COOKIE)?.value;
  if (
    typeof data?.claims.session_id === "string" &&
    proof &&
    adminConfigured()
  ) {
    const { error } = await maintenanceClient()
      .from("admin_sessions")
      .delete()
      .eq("session_id", data.claims.session_id)
      .eq("proof_hash", hash(proof));
    if (error) throw new Error("Unable to end the session. Please retry.");
  }
  await client.auth.signOut({ scope: "local" });
  const store = await cookies();
  for (const c of store.getAll())
    if (c.name.startsWith("sb-") || c.name === ADMIN_PROOF_COOKIE) {
      store.set(c.name, "", {
        ...sessionCookieOptions(adminBasePath()),
        maxAge: 0,
      });
      store.set(c.name, "", { ...sessionCookieOptions("/"), maxAge: 0 });
    }
}
