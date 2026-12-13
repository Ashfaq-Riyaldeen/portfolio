import Link from "next/link";
import { ArrowRight, GitPullRequest } from "lucide-react";
import { SocialIcon } from "@/components/ui/social-icon";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/motion/reveal";
import { getOpenSourceProjects, type SectionConfig } from "@/lib/content";

export async function OpenSource({ config }: { config: SectionConfig }) {
  const projects = await getOpenSourceProjects();
  if (!projects.length) return null;

  return (
    <Section id="open-source">
      <SectionHeading eyebrow="open source" title={config.title} lead="Contributions to upstream projects: practical fixes, developer tools, and tested improvements shared with the community." />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.08} className="h-full">
            <article className="glass flex h-full flex-col rounded-2xl p-6 transition-shadow hover:glow-primary">
              <div className="mb-6 flex items-center gap-3 font-mono text-xs text-secondary">
                <GitPullRequest className="size-5" aria-hidden="true" />
                Upstream contributions
              </div>
              <h3 className="font-display text-xl font-semibold">
                <Link href={`/open-source/${project.slug}`} className="transition-colors hover:text-primary-bright">{project.title}</Link>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>
              {project.highlights.length > 0 && <ul className="mt-5 flex-1 list-disc space-y-2 pl-4 text-sm leading-relaxed text-muted">
                {project.highlights.slice(0, 3).map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>}
              <div className="mt-auto pt-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <Link href={`/open-source/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-medium text-secondary">View contributions <ArrowRight className="size-4" aria-hidden="true" /></Link>
                  <a href={project.contributionsUrl} target="_blank" rel="noopener noreferrer" aria-label={`My merged contributions to ${project.title} on GitHub`} className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground"><SocialIcon platform="github" className="size-4" /> GitHub contributions</a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
