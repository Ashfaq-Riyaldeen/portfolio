import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, GitPullRequest } from "lucide-react";
import { getOpenSourceProject, getOpenSourceProjects } from "@/lib/content";

interface PageProps { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getOpenSourceProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = await getOpenSourceProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/open-source/${project.slug}` },
    openGraph: { title: project.title, description: project.summary, url: `/open-source/${project.slug}` },
  };
}

export default async function OpenSourcePage({ params }: PageProps) {
  const project = await getOpenSourceProject((await params).slug);
  if (!project) notFound();
  const links = [
    { label: "Upstream repository", url: project.repoUrl },
    { label: "Contribution history", url: project.contributionsUrl },
    { label: "Documentation / website", url: project.websiteUrl },
    { label: "My fork", url: project.forkUrl },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl px-6 pb-24 pt-32">
      <Link href="/" className="inline-flex items-center gap-2 font-mono text-sm text-muted hover:text-foreground"><ArrowLeft className="size-4" /> Back to portfolio</Link>
      <header className="mt-8">
        <p className="flex items-center gap-2 font-mono text-sm text-secondary"><GitPullRequest className="size-4" /> Open source contributions</p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl"><span className="text-gradient">{project.title}</span></h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">{project.summary}</p>
      </header>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_280px]">
        <div>
          {project.highlights.length > 0 && <section aria-label="Contribution highlights" className="glass rounded-2xl p-6">
            <h2 className="font-display text-xl font-semibold">Contribution highlights</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          </section>}
          <div className="mt-8 space-y-4 text-base leading-relaxed text-muted [&_h2]:pt-5 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_ul]:list-disc [&_ul]:space-y-4 [&_ul]:pl-5 [&_a]:text-secondary [&_a]:underline [&_strong]:font-medium [&_strong]:text-foreground" dangerouslySetInnerHTML={{ __html: project.description }} />
        </div>
        <aside className="glass rounded-2xl p-6 lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-mono text-xs uppercase tracking-widest text-subtle">Project links</h2>
          <div className="mt-4 space-y-3">{links.filter((link) => link.url).map((link) => <a key={link.label} href={link.url!} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3 text-sm hover:bg-white/5">{link.label}<ArrowUpRight className="size-4 shrink-0 text-secondary" /></a>)}</div>
          {project.lastVerified && <p className="mt-6 border-t border-line pt-5 text-xs leading-relaxed text-muted">Evidence last verified: {project.lastVerified}. PR statuses reflect that record.</p>}
        </aside>
      </div>
    </div>
  );
}
