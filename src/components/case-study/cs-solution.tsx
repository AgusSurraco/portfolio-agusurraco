import Image from "next/image";
import { PosPrototype } from "@/components/case-study/pos-prototype";
import { PosStory } from "@/components/case-study/pos-story";
import { Reveal } from "@/components/ui/reveal";
import { Section, container } from "@/components/ui/section";
import type { CaseStudy } from "@/content/case-studies/postsmart";

export function CsSolution({ solution, prototype }: { solution: CaseStudy["solution"]; prototype: CaseStudy["prototype"] }) {
  return (
    <>
    <Section id="solucion" ghost="04" label={solution.label}>
      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="font-display text-[36px] font-extrabold leading-[1.1] tracking-[-1.5px] md:text-[48px]">{solution.title}</h2>
          <p className="mt-6 text-[18px] leading-[1.6] text-[var(--color-text-secondary)]">{solution.paragraph}</p>
        </div>
        <ul>
          {solution.list.map((item) => (
            <li key={item} className="flex items-start gap-4 border-b border-[var(--border-subtle)] py-4 text-[17px] leading-[1.5]">
              <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cs-accent-light)]" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
    <PosStory story={solution.story} />
    <div className="overflow-hidden">
    <Reveal className={container}>
      <div className="mt-16 grid gap-10 md:grid-cols-[1fr_auto] md:gap-16">
        <div>
          <h3 className="text-[12px] uppercase tracking-[3px] text-[var(--cs-accent-light)]">{solution.compare.eyebrow}</h3>
          <ul className="mt-6">
            {solution.compare.rows.map((row) => (
              <li key={row.topic} className="border-t border-[var(--border-subtle)] py-6">
                <p className="font-display text-[20px] font-bold leading-tight">{row.topic}</p>
                <dl className="mt-3 grid gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm text-[var(--color-text-muted)]">{solution.compare.headers[0]}</dt>
                    <dd className="mt-1 text-base leading-6 text-[var(--color-text-secondary)]">{row.before}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-[var(--cs-accent-light)]">{solution.compare.headers[1]}</dt>
                    <dd className="mt-1 text-base leading-6">{row.after}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-4 md:w-[400px]">
          {solution.compare.screens.map((screen) => (
            <figure key={screen.src}>
              <Image src={screen.src} alt={screen.alt} width={600} height={1334} sizes="(min-width: 768px) 192px, 50vw" className="h-auto w-full rounded-[var(--radius-lg)] border border-[var(--border-subtle)]" />
              <figcaption className="mt-3 text-sm text-[var(--color-text-secondary)]">{screen.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <Image
        src={solution.image.src}
        alt={solution.image.alt}
        width={solution.image.width}
        height={solution.image.height}
        sizes="(min-width: 1024px) 960px, 100vw"
        className="mt-12 h-auto w-full rounded-[var(--radius-xl)]"
      />
      <PosPrototype prototype={prototype} />
    </Reveal>
    </div>
    </>
  );
}
