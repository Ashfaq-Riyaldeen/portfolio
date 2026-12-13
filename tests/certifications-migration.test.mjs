import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { seed } from "../src/lib/content/seed.ts";

const moduleName = process.env.PGLITE_MODULE
  ? pathToFileURL(resolve(process.env.PGLITE_MODULE)).href : "@electric-sql/pglite";
const { PGlite } = await import(moduleName);
const db = new PGlite();
await db.exec(`create role anon; create role authenticated;
  create table certifications (
    id uuid primary key default gen_random_uuid(), title text not null,
    issuer text not null default '', issue_date text not null default '',
    credential_id text, credential_url text, file_url text,
    skills text[] not null default '{}', sort_order integer not null default 0
  );`);
const insert = (title, issuer, url, order) => db.query(
  "insert into certifications(title,issuer,credential_url,sort_order,issue_date,file_url) values ($1,$2,$3,$4,'2026-08','/proof.png') returning id",
  [title, issuer, url, order]);
const spring = await insert("Java Spring Framework, Spring Boot and Spring AI: Gen AI", "Telusko", seed.certifications[1].credentialUrl, 1);
await insert("Git and GitHub", "Google", "https://example.com/git", 2);
await insert("Python for Beginners", "University of Moratuwa", "https://example.com/python", 3);
const sql = await readFile("supabase/migrations/20261213_featured_certifications.sql", "utf8");
await db.exec(sql);
const rows = (await db.query("select * from certifications order by sort_order,id")).rows;
assert.equal(rows.length, 8);
for (const [index, cert] of seed.certifications.entries()) {
  const row = rows[index];
  assert.equal(row.title, cert.title);
  assert.equal(row.issuer, cert.issuer);
  assert.equal(row.credential_id, cert.credentialId);
  assert.equal(row.credential_url, cert.credentialUrl);
  assert.deepEqual(row.skills, cert.skills);
}
assert.equal(rows[1].id, spring.rows[0].id);
assert.equal(rows[1].issue_date, "2026-08");
assert.equal(rows[1].file_url, "/proof.png");
assert.deepEqual(rows.slice(6).map(row => row.title), ["Git and GitHub", "Python for Beginners"]);
const snapshot = (await db.query("select before_rows from portfolio_maintenance.certification_refreshes")).rows[0].before_rows;
assert.equal(snapshot.length, 3);
await db.exec("set role anon");
await assert.rejects(db.query("select * from portfolio_maintenance.certification_refreshes"), /permission denied/);
await db.exec("reset role; update certifications set title='Admin edit' where sort_order=1; delete from certifications where sort_order=6;");
const edited = (await db.query("select * from certifications order by sort_order,id")).rows;
await db.exec(sql);
assert.deepEqual((await db.query("select * from certifications order by sort_order,id")).rows, edited);

// Ambiguous matches must roll back the entire refresh, including its revision guard.
await db.exec("truncate certifications, portfolio_maintenance.certification_refreshes");
await insert("Duplicate A", "TELUSKO", seed.certifications[1].credentialUrl, 1);
await insert("Duplicate B", "TELUSKO", seed.certifications[1].credentialUrl, 2);
await assert.rejects(db.exec(sql), /Multiple records match certificate/);
await db.exec("rollback");
assert.equal((await db.query("select * from certifications")).rows.length, 2);
assert.equal((await db.query("select * from portfolio_maintenance.certification_refreshes")).rows.length, 0);
await db.close();
console.log("Certification migration: exact content/order, preserved records/media/dates, private backup, rerun protection and atomic failure passed.");
