export function adminBasePath() {
  const value = process.env.ADMIN_BASE_PATH ?? "";
  return /^\/[a-zA-Z0-9][a-zA-Z0-9_-]{7,79}$/.test(value) && value !== "/admin"
    ? value
    : "";
}
export function adminConfigured() {
  return Boolean(
    adminBasePath() &&
      process.env.ADMIN_USER_ID &&
      process.env.SUPABASE_SERVICE_ROLE_KEY &&
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}
export const ADMIN_PROOF_COOKIE = "portfolio-admin-visit";
export const ADMIN_IDLE_SECONDS = 900;
export const sessionCookieOptions = (path: string) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path,
});
