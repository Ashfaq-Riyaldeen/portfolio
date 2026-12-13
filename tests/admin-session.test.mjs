import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { loadSource } from "./admin-and-media.test.mjs";

Object.assign(process.env, {
  ADMIN_BASE_PATH: "/test-console",
  ADMIN_USER_ID: "owner",
  SUPABASE_SERVICE_ROLE_KEY: "test-only",
  NEXT_PUBLIC_SUPABASE_URL: "https://example.invalid",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "test-only",
});

function fixture({
  age = 0,
  proof = "browser-proof",
  owner = "owner",
  storedProof = "browser-proof",
  revoked = false,
} = {}) {
  const writes = [],
    cookieWrites = [];
  let updates = 0,
    signedOut = false;
  const client = {
    auth: {
      getUser: async () => ({ data: { user: { id: owner } }, error: null }),
      getClaims: async () => ({
        data: { claims: { sub: owner, session_id: "session" } },
        error: null,
      }),
      signOut: async () => {
        signedOut = true;
        return { error: null };
      },
    },
  };
  const row = revoked
    ? null
    : {
        proof_hash: createHash("sha256").update(storedProof).digest("hex"),
        last_activity_at: new Date(Date.now() - age).toISOString(),
      };
  const query = {
    select() {
      return this;
    },
    eq() {
      return this;
    },
    gt() {
      return this;
    },
    single: async () => ({
      data: row,
      error: row ? null : { message: "missing" },
    }),
    insert: async (value) => {
      writes.push(value);
      return { error: null };
    },
    update() {
      updates++;
      return this;
    },
    delete() {
      writes.push("delete");
      return this;
    },
    then(resolve) {
      resolve({ error: null });
    },
  };
  const api = loadSource("src/lib/admin/session.ts", {
    "@supabase/supabase-js": { createClient: () => ({ from: () => query }) },
    "@/lib/supabase/server": { createAuthClient: async () => client },
    "next/headers": {
      cookies: async () => ({
        get: () => (proof ? { value: proof } : undefined),
        getAll: () => [
          { name: "portfolio-admin-visit", value: proof },
          { name: "sb-test-auth-token", value: "token" },
        ],
        set: (...args) => cookieWrites.push(args),
      }),
    },
  });
  return {
    api,
    client,
    writes,
    cookieWrites,
    updates: () => updates,
    signedOut: () => signedOut,
  };
}

test("admin guard rejects absent/forged proof, non-owner and revoked sessions", async () => {
  for (const options of [
    { proof: "" },
    { proof: "forged" },
    { owner: "someone-else" },
    { revoked: true },
  ]) {
    const f = fixture(options);
    await assert.rejects(f.api.requireAdminSession(true), /Session expired/);
    assert.equal(f.updates(), 0);
  }
});

test("15-minute inactivity is enforced before renewal; background reads do not renew", async (t) => {
  const now = Date.now();
  t.mock.method(Date, "now", () => now);
  const active = fixture({ age: 899999 });
  await active.api.requireAdminSession();
  assert.equal(active.updates(), 0);
  await active.api.requireAdminSession(true);
  assert.equal(active.updates(), 1);
  const expired = fixture({ age: 900000 });
  await assert.rejects(
    expired.api.requireAdminSession(true),
    /Session expired/,
  );
  assert.equal(expired.updates(), 0);
});

test("login creates random browser-session proof, storing only its hash", async () => {
  const f = fixture();
  await f.api.startAdminSession(f.client);
  const [name, value, options] = f.cookieWrites[0];
  assert.equal(name, "portfolio-admin-visit");
  assert.ok(value.length >= 40);
  assert.equal(
    f.writes[0].proof_hash,
    createHash("sha256").update(value).digest("hex"),
  );
  assert.equal(options.httpOnly, true);
  assert.equal(options.sameSite, "lax");
  assert.equal(options.path, "/test-console");
  assert.equal(options.maxAge, undefined);
  assert.equal(options.expires, undefined);
});

test("logout revokes the application session and clears both old and scoped cookies", async () => {
  const f = fixture();
  await f.api.endAdminSession();
  assert.ok(f.writes.includes("delete"));
  assert.ok(f.signedOut());
  assert.equal(f.cookieWrites.length, 4);
  assert.ok(
    f.cookieWrites.every(
      ([, value, options]) => value === "" && options.maxAge === 0,
    ),
  );
});
