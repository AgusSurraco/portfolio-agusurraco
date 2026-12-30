import type { ReactNode } from "react";
import { Section, card } from "@/components/ui/section";
import type { CaseStudy, CaseStudyCard, ProcessStep } from "@/content/case-studies/postsmart";

function Step({ step, children }: { step: ProcessStep; children: ReactNode }) {
  return (
    <li className="pt-12 first:pt-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <p className="mb-2 font-sans text-[12px] font-medium uppercase tracking-[3px] text-[var(--cs-accent-light)]">{step.eyebrow}</p>
          <h3 className="font-display text-[26px] font-bold leading-tight tracking-[-.5px] md:text-[32px]">{step.title}</h3>
        </div>
        <span className="rounded-full border border-white/[0.18] bg-[var(--color-bg-base)] px-4 py-1.5 text-[12px] uppercase tracking-[2px]">{step.tag}</span>
      </div>
      <p className="mt-6 max-w-[760px] text-[18px] leading-[1.6] text-[var(--color-text-secondary)]">{step.body}</p>
      <div className="mt-8">{children}</div>
    </li>
  );
}

function Cards({ items, columns }: { items: CaseStudyCard[]; columns: string }) {
  return (
    <ul className={`grid gap-4 ${columns}`}>
      {items.map((item) => (
        <li key={item.title} className={`${card} h-full p-6`}>
          <h4 className="font-display text-[20px] font-bold leading-tight">{item.title}</h4>
          <p className="mt-3 text-[15px] leading-[1.6] text-[var(--color-text-secondary)]">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function CsProcess({ process }: { process: CaseStudy["process"] }) {
  const [empathize, ideate, test] = process.steps;
  return (
    <Section id="proceso" ghost="03" label={process.label}>
      <ol>
        <Step step={empathize}><Cards items={process.references} columns="md:grid-cols-2" /></Step>
        <Step step={ideate}><Cards items={process.rules} columns="md:grid-cols-3" /></Step>
        <Step step={test}><Cards items={process.testCards} columns="md:grid-cols-3" /></Step>
      </ol>
    </Section>
  );
}
