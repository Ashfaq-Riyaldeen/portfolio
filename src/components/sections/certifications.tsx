import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { getCertifications, type SectionConfig } from "@/lib/content";
import { CertificationsClient } from "./certifications-client";

export async function Certifications({ config }: { config: SectionConfig }) {
  const certifications = await getCertifications();
  if (certifications.length === 0) return null;

  return (
    <Section id="certifications">
      <SectionHeading eyebrow="certifications" title={config.title} />
      <CertificationsClient certifications={certifications.slice(0, 6)} />
      <div className="mt-10 flex justify-center">
        <a
          href="https://www.linkedin.com/in/ashfaq-riyaldeen/details/certifications/"
          target="_blank"
          rel="noopener noreferrer"
          className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-white/10"
        >
          View all certifications
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
}
