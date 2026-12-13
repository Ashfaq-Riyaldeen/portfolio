import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { seed } from "../src/lib/content/seed.ts";
const moduleName = process.env.PGLITE_MODULE
  ? pathToFileURL(resolve(process.env.PGLITE_MODULE)).href
  : "@electric-sql/pglite";
const { PGlite } = await import(moduleName);
const db = new PGlite();
await db.exec(`create role anon; create role authenticated; create role service_role bypassrls;
 create schema auth; create schema storage;
 create table auth.users(id uuid primary key);
 create table auth.sessions(id uuid primary key,user_id uuid references auth.users(id));
 create function auth.jwt() returns jsonb language sql stable as $$ select nullif(current_setting('request.jwt.claims',true),'')::jsonb $$;
 create function auth.uid() returns uuid language sql stable as $$ select (auth.jwt()->>'sub')::uuid $$;
 create table storage.buckets(id text primary key,name text,public boolean);
 create table storage.objects(id uuid default gen_random_uuid(),bucket_id text);
`);
await db.exec(await readFile("supabase/schema.sql", "utf8"));
await db.exec(
  await readFile(
    "supabase/migrations/20261209_open_source_projects.sql",
    "utf8",
  ),
);
await db.exec(
  "update open_source_projects set title='Before refresh',published=false,sort_order=77 where slug='facepalm-maven-plugin'",
);
const contentSQL = await readFile(
  "supabase/migrations/20261213_open_source_evidence.sql",
  "utf8",
);
await db.exec(contentSQL);
const rows = (
  await db.query("select * from open_source_projects order by slug")
).rows;
for (const project of seed.openSourceProjects.slice(0, 2)) {
  const row = rows.find((row) => row.slug === project.slug);
  assert.equal(row.description, project.description);
  assert.deepEqual(row.highlights, project.highlights);
}
assert.equal(
  rows.find((row) => row.slug === "facepalm-maven-plugin").published,
  false,
);
assert.equal(
  rows.find((row) => row.slug === "facepalm-maven-plugin").sort_order,
  77,
);
await db.exec(
  "update open_source_projects set title='Later admin edit' where slug='jvm-mcp'",
);
await db.exec(contentSQL);
assert.equal(
  (
    await db.query(
      "select title from open_source_projects where slug='jvm-mcp'",
    )
  ).rows[0].title,
  "Later admin edit",
);
await db.exec(
  "grant usage on schema public,storage,auth to anon,authenticated; grant all on all tables in schema public,storage to authenticated; grant select on all tables in schema public to anon;",
);
const securitySQL = await readFile(
  "supabase/migrations/20261213_admin_sessions.sql",
  "utf8",
);
await db.exec(securitySQL);
const owner = "00000000-0000-0000-0000-000000000001",
  session = "00000000-0000-0000-0000-000000000002";
await db.query("insert into auth.users values ($1)", [owner]);
await db.query("insert into auth.sessions values ($1,$2)", [session, owner]);
await db.query("select set_config('request.jwt.claims',$1,false)", [
  JSON.stringify({ sub: owner, session_id: session }),
]);
await db.exec("set role authenticated");
assert.equal(
  (
    await db.query(
      "update open_source_projects set title='Blocked' where slug='jvm-mcp' returning slug",
    )
  ).rows.length,
  0,
);
await assert.rejects(
  db.query("select * from admin_sessions"),
  /permission denied/,
);
await db.exec("reset role");
await db.query(
  "insert into admin_sessions(session_id,user_id,proof_hash,last_activity_at) values ($1,$2,$3,now()-interval '899 seconds')",
  [session, owner, "a".repeat(64)],
);
await db.exec("set role authenticated");
assert.equal(
  (
    await db.query(
      "update open_source_projects set title='Allowed' where slug='jvm-mcp' returning slug",
    )
  ).rows.length,
  1,
);
await db.exec(
  "reset role; update admin_sessions set last_activity_at=now()-interval '900 seconds'; set role authenticated",
);
assert.equal(
  (
    await db.query(
      "update open_source_projects set title='Blocked after expiry' where slug='jvm-mcp' returning slug",
    )
  ).rows.length,
  0,
);
await db.exec(
  "reset role; update admin_sessions set last_activity_at=now(); delete from auth.sessions; set role authenticated",
);
assert.equal(
  (
    await db.query(
      "update open_source_projects set title='Blocked after revoke' where slug='jvm-mcp' returning slug",
    )
  ).rows.length,
  0,
);
await db.exec("reset role; set role anon");
assert.ok(
  (await db.query("select * from open_source_projects")).rows.length > 0,
);
await assert.rejects(
  db.query("select * from admin_sessions"),
  /permission denied/,
);
await db.exec("reset role");
await db.exec(securitySQL);
await db.close();
console.log(
  "Evidence refresh preservation/reruns and database session expiry, revocation, privacy and public reads passed.",
);
