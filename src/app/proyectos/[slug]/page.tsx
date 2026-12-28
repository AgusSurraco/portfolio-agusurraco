import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseNav } from "@/components/case-study/case-nav";
import { CsContext } from "@/components/case-study/cs-context";
import { CsHero } from "@/components/case-study/cs-hero";
import { CsMarquee } from "@/components/case-study/cs-marquee";
import { CsProblem } from "@/components/case-study/cs-problem";
import { CsProcess } from "@/components/case-study/cs-process";
import { CsResults } from "@/components/case-study/cs-results";
import { CsSolution } from "@/components/case-study/cs-solution";
import { NextCase } from "@/components/case-study/next-case";
import { Footer } from "@/components/layout/footer";
import { caseStudies } from "@/content/case-studies/postsmart";
import { featuredProjects } from "@/content/projects";
import { JsonLd, buildMetadata, caseJsonLd } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

function getCaseStudy(slug: string) {
  return slug in caseStudies ? caseStudies[slug as keyof typeof caseStudies] : undefined;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProjects.filter((p) => getCaseStudy(p.slug)).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  return study ? buildMetadata({ ...study.meta, path: `/proyectos/${study.slug}`, image: `/images/og/${study.slug}.jpg`, imageAlt: study.meta.title }) : {};
}

export default async function CaseStudyPage({ params }: Params) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();
  return (
    <main className="theme-postsmart">
      <JsonLd data={caseJsonLd({ name: "PostSmart", description: study.meta.description, path: `/proyectos/${study.slug}`, image: `/images/og/${study.slug}.jpg`, keywords: ["Product Design", "UX/UI", "Rediseño", "Punto de venta", "Pagos"] })} />
      <CaseNav nav={study.nav} wideRail />
      <CsHero hero={study.hero} />
      <CsContext context={study.context} />
      <CsProblem problem={study.problem} />
      <CsMarquee words={study.marquee} />
      <CsProcess process={study.process} />
      <CsSolution solution={study.solution} prototype={study.prototype} />
      <CsResults results={study.results} prototype={study.prototype} />
      <NextCase currentSlug={study.slug} />
      <div className="pt-20 md:pt-[120px]"><Footer /></div>
    </main>
  );
}
