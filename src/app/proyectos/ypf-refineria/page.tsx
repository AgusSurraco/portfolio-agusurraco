import type { Metadata } from "next";
import { CaseNav } from "@/components/case-study/case-nav";
import { CsMarquee } from "@/components/case-study/cs-marquee";
import { ChapterBar } from "@/components/case-study/duty/chapter-bar";
import { DutyContext, DutyHero, DutyNextCase, DutyProblem, DutyProcess, DutyResults, DutyScene, DutySolution } from "@/components/case-study/duty/duty-sections";
import { Footer } from "@/components/layout/footer";
import { duty } from "@/content/case-studies/duty";

export const metadata: Metadata = duty.meta;

export default function DutyCasePage() {
  return (
    <main className="theme-duty">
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
