import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { seed } from "../src/lib/content/seed.ts";
import { filterProjects, PROJECT_CATEGORIES } from "../src/lib/content/project-search.ts";
import { formatMonth } from "../src/lib/utils.ts";
import { statNumberFormat } from "../src/lib/content/stat-format.ts";
import { visibleSections } from "../src/lib/content/sections.ts";

test("open source content preserves contribution evidence and independent visibility", () => {
  assert.equal(seed.projects.length, 20);
  assert.equal(seed.openSourceProjects.length, 3);
  assert.equal(new Set(seed.openSourceProjects.map(p => p.slug)).size, 3);
  const content = structuredClone(seed);
  const keys = () => visibleSections(content).map(s => s.key);
  assert.equal(keys()[keys().indexOf("projects") + 1], "open-source");
  content.openSourceProjects.forEach(p => { p.published = false; });
  assert.ok(!keys().includes("open-source"));
  assert.ok(keys().includes("projects"));
  content.openSourceProjects[0].published = true;
  assert.ok(keys().includes("open-source"));
  content.sections.find(s => s.key === "open-source").visible = false;
  assert.ok(!keys().includes("open-source"));
  for (const [index, count] of [10, 10, 5].entries()) {
    const project = seed.openSourceProjects[index];
    assert.match(project.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.equal((project.description.match(/\/pull\/\d+/g) ?? []).length, count);
    assert.equal(new URL(project.repoUrl).hostname, "github.com");
    assert.equal(new URL(project.contributionsUrl).hostname, "github.com");
    assert.ok(project.highlights.length >= 3);
  }
  for (const [index, pr] of [[0, 461], [2, 42]]) {
    assert.match(seed.openSourceProjects[index].description, new RegExp("#" + pr + "[^<]*</a> <strong>Implemented; awaiting"));
  }
});

test("section navigation follows saved order and excludes hidden, empty, and draft-only content", () => {
  const content = structuredClone(seed);
  content.sections.forEach((s) => { s.visible = ["about", "projects", "blogs", "contact", "resume", "faq"].includes(s.key); });
  content.sections.find((s) => s.key === "contact").sortOrder = -1;
  assert.deepEqual(visibleSections(content).map((s) => s.key), ["contact", "about", "projects", "resume"]);
  content.projects.forEach((p) => { p.published = false; });
  content.profile.resumeUrl = null;
  assert.deepEqual(visibleSections(content).map((s) => s.key), ["contact", "about"]);
  content.blogPosts = [{published:true}];
  content.faqs = [{question:"Example", answer:"Answer"}];
  assert.ok(visibleSections(content).some((s) => s.key === "blogs"));
  assert.ok(visibleSections(content).some((s) => s.key === "faq"));
});

test("homepage title, current portrait, and decimal highlights match the approved presentation", () => {
  assert.equal(seed.settings.siteTitle, "Ashfaq Riyaldeen");
  assert.deepEqual(seed.stats, [
    {label:"Projects & Research", value:20, suffix:"+"},
    {label:"CGPA", value:3.77, suffix:"/4.0"},
    {label:"Experience", value:1, suffix:"+ years"},
  ]);
  assert.equal(statNumberFormat(3.77).format(3.77), "3.77");
  assert.equal(statNumberFormat(3.77).format(1), "1.00");
  assert.equal(statNumberFormat(20).format(20), "20");
  assert.equal(statNumberFormat(1).format(1), "1");
  assert.deepEqual(readFileSync(new URL("../public" + seed.profile.avatarUrl, import.meta.url)), readFileSync(new URL("../public/ashfaq-portrait.png", import.meta.url)));
  assert.ok(!JSON.stringify(seed).includes(" — "));
});

test("catalogue covers the approved projects without duplicates or unsupported completion claims", () => {
  assert.equal(seed.projects.length, 20);
  assert.equal(new Set(seed.projects.map((p) => p.slug)).size, 20);
  assert.deepEqual(seed.projects.filter((p) => p.featured).map((p) => p.slug), [
    "dn-dental-clinic", "playarena", "choojava", "prexon", "hospital-vitals", "fazd-sdvn",
  ]);
  for (const project of seed.projects) {
    assert.match(project.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(project.categories.every((category) => PROJECT_CATEGORIES.includes(category)));
    assert.ok(project.description.includes("Project scope"));
    if (project.githubUrl) assert.equal(new URL(project.githubUrl).hostname, "github.com");
  }
  assert.match(seed.projects.find((p) => p.slug === "gland-segmentation-proposal").summary, /proposal/);
  assert.match(seed.projects.find((p) => p.slug === "hospital-vitals").description, /simulated/);
  assert.match(seed.projects.find((p) => p.slug === "playarena").description, /mocked/);
  assert.match(seed.projects.find((p) => p.slug === "choojava").description, /torn down/);
});

test("project search combines case-insensitive words, categories, and publication state", () => {
  assert.deepEqual(filterProjects(seed.projects, "AI & ML", "  NEXT.JS   FastAPI  ").map((p) => p.slug), ["prexon"]);
  assert.deepEqual(filterProjects(seed.projects, "Data & Analytics", "spark").map((p) => p.slug), ["hospital-vitals"]);
  assert.equal(filterProjects(seed.projects, "Mobile & Hardware", "spring").length, 0);
  assert.equal(filterProjects(seed.projects, "All", " ").length, 20);
  assert.equal(filterProjects([{...seed.projects[0], published:false}], "All", "").length, 0);
});

test("profile, experience, qualifications and public sections reflect the supplied records", () => {
  assert.equal(seed.profile.email, "ashfaq.riyaldeen@gmail.com");
  assert.equal(seed.profile.location, "Colombo, Sri Lanka");
  assert.deepEqual(seed.profile.roles, ["Software Engineer", "Full Stack Developer"]);
  assert.equal(seed.education[0].endDate, "2026-10");
  assert.deepEqual(seed.experience.map((entry) => entry.type), ["part-time", "internship", "university-project"]);
  assert.equal(seed.experience[2].endDate, "2025-03");
  assert.equal(seed.certifications.length, 6);
  assert.ok(seed.certifications.every((cert) => cert.issueDate === "" && cert.credentialUrl));
  assert.equal(seed.achievements.length, 2);
  assert.ok(seed.achievements.every((award) => award.date === "2025" && award.title.startsWith("Finalist")));
  assert.ok(seed.skillCategories.flatMap((category) => category.skills).every((skill) => skill.level === null));
  assert.deepEqual(seed.blogPosts, []);
  assert.deepEqual(seed.testimonials, []);
  for (const key of ["blogs", "testimonials", "services", "faq", "gallery"]) assert.equal(seed.sections.find((section) => section.key === key).visible, false);
  assert.match(seed.publications[0].abstract, /not a peer-reviewed publication/);
});

test("date display does not invent months or show blank certificate dates as Present", () => {
  assert.equal(formatMonth("2025"), "2025");
  assert.equal(formatMonth("2026-10"), "Oct 2026");
  assert.equal(formatMonth(""), "");
  assert.equal(formatMonth(null), "Present");
});

test("local CV and portrait exist; supplied PDF is copied without modification", () => {
  const cv = readFileSync(new URL("../public" + seed.profile.resumeUrl, import.meta.url));
  assert.equal(cv.subarray(0, 5).toString(), "%PDF-");
  assert.ok(existsSync(new URL("../public" + seed.profile.avatarUrl, import.meta.url)));
  const original = new URL("../files/Ashfaq_Riyaldeen_CV.pdf", import.meta.url);
  if (existsSync(original)) {
    const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
    assert.equal(hash(cv), hash(readFileSync(original)));
  }
});
