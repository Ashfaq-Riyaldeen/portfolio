import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { seed } from "../src/lib/content/seed.ts";

// Same optional, isolated PostgreSQL engine as admin-repair.test.mjs.
const moduleName = process.env.PGLITE_MODULE
  ? pathToFileURL(resolve(process.env.PGLITE_MODULE)).href : "@electric-sql/pglite";
const { PGlite } = await import(moduleName);
const db = new PGlite();
await db.exec(`create role anon; create role authenticated;
  create schema storage;
  create table storage.buckets(id text primary key, name text, public boolean);
  create table storage.objects(id uuid default gen_random_uuid(), bucket_id text);`);
await db.exec(await readFile("supabase/schema.sql", "utf8"));
for (const section of seed.sections.filter(s => s.key !== "open-source").reverse()) {
  await db.query("insert into sections(key,title,nav_label,visible,sort_order) values ($1,$2,$3,$4,$5)",
    [section.key, section.title, section.navLabel, section.visible, 30 - section.sortOrder]);
}
const before = (await db.query("select key, visible from sections order by sort_order, key")).rows;
const sql = await readFile("supabase/migrations/20261209_open_source_projects.sql", "utf8");
await db.exec(sql);
const sections = (await db.query("select key,visible,sort_order from sections order by sort_order")).rows;
assert.deepEqual(sections.filter(s => s.key !== "open-source").map(({key,visible}) => ({key,visible})), before);
assert.equal(sections[sections.findIndex(s => s.key === "projects") + 1].key, "open-source");
assert.deepEqual(sections.map(s => s.sort_order), sections.map((_,i) => i+1));
assert.equal((await db.query("select * from open_source_projects")).rows.length, 3);
for (const project of seed.openSourceProjects) {
  const row = (await db.query("select * from open_source_projects where slug=$1", [project.slug])).rows[0];
  assert.equal(row.description, project.description);
  assert.deepEqual(row.highlights, project.highlights);
}
await db.exec("grant usage on schema public to anon, authenticated; set role authenticated;");
await db.exec("update open_source_projects set published=false, title='Admin draft' where slug='facepalm-maven-plugin';");
assert.equal((await db.query("select * from open_source_projects")).rows.length, 3);
await db.exec("set role anon");
assert.equal((await db.query("select * from open_source_projects")).rows.length, 2);
assert.equal((await db.query("select * from open_source_projects where slug='facepalm-maven-plugin'")).rows.length, 0);
await assert.rejects(db.exec("update open_source_projects set published=true"), /permission denied/);
await db.exec("reset role; delete from open_source_projects where slug='jvm-mcp'; update sections set visible=false where key='open-source';");
await db.exec(sql);
assert.equal((await db.query("select * from open_source_projects")).rows.length, 2);
assert.equal((await db.query("select title from open_source_projects where slug='facepalm-maven-plugin'")).rows[0].title, "Admin draft");
assert.equal((await db.query("select visible from sections where key='open-source'")).rows[0].visible, false);
await db.close();
console.log("Open source migration: seed fidelity, preserved layout, draft privacy, authenticated edits and repeat-run protection passed.");
