import { cache } from "react";
import { seed } from "./seed";
import { fetchSiteContent } from "./supabase";
import { visibleSections } from "./sections";
import type {
  Achievement,
  BlogPost,
  Certification,
  CodingProfile,
  EducationEntry,
  ExperienceEntry,
  FaqEntry,
  GalleryItem,
  LanguageEntry,
  Profile,
  Project,
  OpenSourceProject,
  Publication,
  SectionConfig,
  Service,
  SiteContent,
  SiteSettings,
  SkillCategory,
  Stat,
  Testimonial,
  VolunteeringEntry,
} from "./types";

export * from "./types";

/**
 * Content access layer.
 *
 * With Supabase env vars present, these getters read from the database;
 * without them (or if the fetch fails, e.g. schema not applied yet) they
 * serve the local seed — the site never breaks, components never change.
 */
export const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

export interface ContentState {
  data: SiteContent;
  source: "supabase" | "local" | "fallback";
  error?: string;
}

/** Admin checks bypass the public cache and exercise the same anonymous read path. */
export async function readContentState(fresh = false): Promise<ContentState> {
  // Explicit opt-in for reviewing content before applying the database migration.
  // Production continues to use editable Supabase records by default.
  if (process.env.PORTFOLIO_CONTENT_SOURCE === "local" || !isSupabaseConfigured) {
    return { data: seed, source: "local" };
  }
  try {
    return { data: await fetchSiteContent(fresh), source: "supabase" };
  } catch (error) {
    console.warn(
      "[content] Supabase fetch failed: serving seed content instead:",
      error instanceof Error ? error.message : error,
    );
    return { data: seed, source: "fallback", error: error instanceof Error ? error.message : "Content could not be loaded." };
  }
}

const content = cache(async (): Promise<SiteContent> => (await readContentState()).data);

export async function getProfile(): Promise<Profile> {
  return (await content()).profile;
}

export async function getSettings(): Promise<SiteSettings> {
  return (await content()).settings;
}

export async function getSections(): Promise<SectionConfig[]> {
  const { sections } = await content();
  return [...sections].sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getVisibleSections(): Promise<SectionConfig[]> {
  return visibleSections(await content());
}

export async function getStats(): Promise<Stat[]> {
  return (await content()).stats;
}

export async function getEducation(): Promise<EducationEntry[]> {
  return (await content()).education;
}

export async function getSkillCategories(): Promise<SkillCategory[]> {
  return (await content()).skillCategories;
}

export async function getProjects(): Promise<Project[]> {
  return (await content()).projects.filter((p) => p.published);
}

export async function getProject(slug: string): Promise<Project | null> {
  return (await getProjects()).find((p) => p.slug === slug) ?? null;
}

export async function getOpenSourceProjects(): Promise<OpenSourceProject[]> {
  return (await content()).openSourceProjects.filter((project) => project.published);
}

export async function getOpenSourceProject(slug: string): Promise<OpenSourceProject | null> {
  return (await getOpenSourceProjects()).find((project) => project.slug === slug) ?? null;
}

export async function getPublications(): Promise<Publication[]> {
  return (await content()).publications;
}

export async function getExperience(): Promise<ExperienceEntry[]> {
  return (await content()).experience;
}

export async function getCertifications(): Promise<Certification[]> {
  return (await content()).certifications;
}

export async function getAchievements(): Promise<Achievement[]> {
  return (await content()).achievements;
}

export async function getCodingProfiles(): Promise<CodingProfile[]> {
  return (await content()).codingProfiles;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const { blogPosts } = await content();
  return blogPosts
    .filter((p) => p.published)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  return (await getBlogPosts()).find((p) => p.slug === slug) ?? null;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return (await content()).testimonials;
}

export async function getVolunteering(): Promise<VolunteeringEntry[]> {
  return (await content()).volunteering;
}

export async function getGallery(): Promise<GalleryItem[]> {
  return (await content()).gallery;
}

export async function getLanguages(): Promise<LanguageEntry[]> {
  return (await content()).languages;
}

export async function getServices(): Promise<Service[]> {
  return (await content()).services;
}

export async function getFaqs(): Promise<FaqEntry[]> {
  return (await content()).faqs;
}
