import { CaseNav } from "@/components/case-study/case-nav";
import { CsMarquee } from "@/components/case-study/cs-marquee";
import { ChapterBar } from "@/components/case-study/duty/chapter-bar";
import { DutyContext, DutyHero, DutyNextCase, DutyProblem, DutyProcess, DutyResults, DutyScene, DutySolution } from "@/components/case-study/duty/duty-sections";
import { Footer } from "@/components/layout/footer";
import { duty } from "@/content/case-studies/duty";
import { JsonLd, buildMetadata, caseJsonLd } from "@/lib/seo";

const path = `/proyectos/${duty.slug}`;
const image = "/images/og/duty.jpg";

export const metadata = buildMetadata({ ...duty.meta, path, image, imageAlt: "Operario con casco y lente inteligente frente a una bomba que pierde. El experto ve lo mismo que vos" });

export default function DutyCasePage() {
  return (
    <main className="theme-duty">
      <JsonLd data={caseJsonLd({ name: "Duty, YPF Refinería", description: duty.meta.description, path, image, keywords: ["Product Design", "UX Research", "Lentes inteligentes", "Interfaz por voz", "Spec-Driven Development", "MVP", "Diseño con IA"] })} />
      <CaseNav nav={duty.nav} wideRail />
      <ChapterBar label="Capítulos" items={duty.nav.items} />
      <DutyHero />
      <DutyContext />
      <DutyScene />
      <DutyProblem />
      <CsMarquee words={duty.marquee} />
      <DutyProcess />
      <DutySolution />
      <DutyResults />
      <DutyNextCase />
      <div className="pt-20 md:pt-[120px]"><Footer /></div>
    </main>
  );
}
