import type { ReactNode } from "react";
import { DutyPrototype } from "@/components/case-study/duty/duty-prototype";
import { LensCompare } from "@/components/case-study/duty/lens-compare";
import { LensFrame } from "@/components/case-study/duty/lens-frame";
import { LensVideo } from "@/components/case-study/duty/lens-video";
import { MobileCarousel } from "@/components/case-study/duty/mobile-carousel";
import { MobileTabs } from "@/components/case-study/duty/mobile-tabs";
import { Header } from "@/components/layout/header";
import { ProjectCard } from "@/components/projects/project-card";
import { brutalistButtonAlt } from "@/components/ui/button";
import { Chip, glass } from "@/components/ui/chip";
import { Section, SectionLabel, card, container } from "@/components/ui/section";
import { duty, dutyScreens } from "@/content/case-studies/duty";
import { featuredProjects } from "@/content/projects";

const h2 = "font-display text-[36px] font-extrabold leading-[1.1] tracking-[-1.5px] md:text-[48px]";
const h3 = "font-display text-[28px] font-extrabold leading-[1.15] tracking-[-1px] md:text-[36px]";
const lead = "text-[18px] leading-[1.6] text-[var(--color-text-secondary)]";
const accentCard = "rounded-[var(--radius-xl)] bg-[var(--accent)] text-[var(--on-accent)]";
const HALF = "(min-width: 1024px) 472px, (min-width: 768px) 50vw, 100vw";

export function DutyHero() {
  const { hero } = duty;
  return (
    <section
      id="inicio"
      className="relative flex flex-col md:min-h-[780px] overflow-hidden"
      style={{
        backgroundColor: "var(--color-bg-base)",
        backgroundImage:
          "radial-gradient(circle at 78% 42%, color-mix(in srgb, var(--accent-mid) 34%, transparent), transparent 52%), radial-gradient(circle at 0% 100%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 46%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(255 255 255 / 4%) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 4%) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
        }}
      />
      <Header />

      <div className={`relative flex flex-1 flex-col pt-[107px] ${container}`}>
        <div className="grid flex-1 items-center gap-12 pb-12 md:grid-cols-2 md:gap-8">
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <span aria-hidden="true" className="flex h-14 w-14 items-center justify-center rounded-[14px] bg-[var(--accent)] font-display text-[28px] font-extrabold text-[var(--on-accent)]">D</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.18] bg-white/[0.06] px-4 py-2 font-sans text-[12px] font-medium tracking-[1.5px]">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--accent-light)]" />
                {hero.pill}
              </span>
            </div>
            <h1 className="mt-8 font-display text-[clamp(40px,5.2vw,56px)] font-extrabold leading-[1.04] tracking-[-2.5px]">
              <span className="block">{hero.titleLine1}</span>
              <span className="block text-[var(--accent-light)] md:whitespace-nowrap">{hero.titleLine2}</span>
            </h1>
            <p className="mt-6 max-w-[460px] font-sans text-[20px] font-light leading-[1.5] text-white/75">{hero.subtitle}</p>
          </div>

          <div className="relative w-full lg:ml-6 lg:w-[460px] xl:w-[560px]">
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[320px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-mid)] opacity-[0.35] blur-[140px]" />
            <LensVideo src={hero.video} screen={dutyScreens.llamada} className="drop-shadow-[0_40px_60px_rgb(0_0_0_/_50%)]" />
            <Chip {...hero.chips[0]} className="hidden lg:absolute lg:-top-20 lg:right-6 lg:block" />
            <Chip {...hero.chips[1]} className="hidden lg:absolute lg:-bottom-20 lg:left-6 lg:block" />
          </div>

          <div className="grid grid-cols-2 gap-3 md:col-span-2 md:flex lg:hidden">
            {hero.chips.map((chip) => <Chip key={chip.label} {...chip} className="relative" />)}
          </div>
        </div>
      </div>

      <dl className={`relative ${glass} mx-auto grid w-full max-w-[960px] grid-cols-2 gap-x-6 gap-y-4 rounded-t-[20px] border-b-0 px-6 py-5 md:grid-cols-3 lg:grid-cols-6`}>
        {hero.meta.map((item) => (
          <div key={item.label}>
            <dt className="text-[11px] uppercase tracking-[2px] text-[var(--color-text-secondary)]">{item.label}</dt>
            <dd className="mt-1 text-sm text-white/90">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function DutyContext() {
  const { context } = duty;
  return (
    <Section id="contexto" ghost="01" label={context.label}>
      <div className="mt-10 grid gap-10 md:grid-cols-[414fr_470fr] md:gap-[76px]">
        <div>
          <h2 className={h2}>{context.title}</h2>
          {context.paragraphs.map((p) => <p key={p} className={`mt-6 ${lead}`}>{p}</p>)}
        </div>
        <div className="grid content-start grid-cols-2 gap-3">
          <div className={`col-span-2 p-6 md:p-8 ${accentCard}`}>
            <p className="font-sans text-[44px] font-bold leading-none tracking-[-1.5px] md:text-[64px]">{context.bigCard.title}</p>
            <p className="mt-4 text-base">{context.bigCard.body}</p>
          </div>
          {context.cards.map((c) => (
            <div key={c.title} className={`${card} p-5 md:p-6`}>
              <p className="font-display text-[20px] font-bold leading-tight md:text-[24px]">{c.title}</p>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function DutyScene() {
  const { scene } = duty;
  return (
    <section aria-labelledby="escena" className="relative mt-20 h-[580px] overflow-hidden bg-[#0F1214] md:mt-[120px] md:h-auto md:aspect-[1400/680] md:max-h-[820px] md:w-full">
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG animado: next/image no aporta nada acá */}
      <img src={scene.image} alt={scene.alt} width={1400} height={760} loading="lazy" className="absolute inset-x-0 bottom-0 h-[400px] w-full object-cover object-[80%_100%] md:h-full md:object-[50%_100%]" />
      <div className={`relative pt-12 md:pt-[7vw] ${container}`}>
        <p className="font-sans text-[12px] font-medium uppercase tracking-[3px] text-[var(--accent-light)]">{scene.label}</p>
        <h2 id="escena" className="mt-4 max-w-[320px] font-display text-[40px] font-extrabold leading-[1.04] tracking-[-1.8px] md:max-w-[28vw] md:text-[clamp(36px,5vw,72px)] md:tracking-[-3px] xl:max-w-[360px]">{scene.title}</h2>
      </div>
    </section>
  );
}

export function DutyProblem() {
  const { problem } = duty;
  return (
    <Section id="problema" ghost="02" label={problem.label}>
      <div className={`mt-10 p-7 pb-8 md:p-14 ${accentCard}`}>
        <h2 className="font-display text-[38px] font-extrabold leading-[1.04] tracking-[-1.6px] md:text-[72px] md:leading-[1] md:tracking-[-3.2px]">{problem.finding}</h2>
        <p className="mt-8 text-[15px] font-medium md:mt-14 md:text-base">{problem.attribution}</p>
      </div>
      <p className="mt-10 max-w-[760px] text-[20px] leading-[1.6] text-[var(--color-text-secondary)] md:text-[22px]">{problem.statement}</p>

      <div className="mt-12">
        <MobileCarousel
          label="Qué le falta al operario"
          desktop="md:grid-cols-3 md:gap-4"
          items={problem.cards.map((c) => ({
            key: c.title,
            content: (
              <div className={`flex h-full flex-col p-6 ${card}`}>
                <h3 className="font-display text-[24px] font-bold leading-tight md:text-[22px]">{c.title}</h3>
                <p className={`mt-3 text-[17px] leading-[1.5] md:text-[15px] md:leading-[1.6] text-[var(--color-text-secondary)]`}>{c.body}</p>
              </div>
            ),
          }))}
        />
      </div>

      <hr className="my-12 border-0 border-t border-[var(--border-subtle)] md:my-20" />

      <div className="grid gap-6 md:grid-cols-2 md:gap-16">
        <h3 className={h3}>{problem.rejected.title}</h3>
        <div>
          {problem.rejected.paragraphs.map((p, i) => <p key={p} className={`${lead} ${i ? "mt-4" : ""}`}>{p}</p>)}
        </div>
      </div>
      <figure className="mt-10">
        <MobileTabs
          label="Pantallas de la primera solución"
          desktop="md:grid-cols-2 md:gap-4"
          tabs={problem.rejected.screens.map((s) => ({ label: s.label, content: <LensFrame screen={dutyScreens[s.id]} sizes={HALF} /> }))}
        />
        <figcaption className="mt-4 text-sm text-[var(--color-text-secondary)]">{problem.rejected.caption}</figcaption>
      </figure>
    </Section>
  );
}

function Step({ step, children }: { step: (typeof duty.process.steps)[number]; children?: ReactNode }) {
  return (
    <li className="pt-14 first:pt-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <p className="mb-2 font-sans text-[12px] font-medium uppercase tracking-[3px] text-[var(--accent-light)]">{step.eyebrow}</p>
          <h3 className="font-display text-[26px] font-bold leading-tight tracking-[-.5px] md:text-[32px]">{step.title}</h3>
        </div>
        <span className="rounded-full border border-white/[0.18] bg-[var(--color-bg-base)] px-4 py-1.5 text-[12px] uppercase tracking-[2px]">{step.tag}</span>
      </div>
      <p className={`mt-6 max-w-[760px] ${lead}`}>{step.body}</p>
      {children && <div className="mt-8">{children}</div>}
    </li>
  );
}

export function DutyProcess() {
  const { process } = duty;
  const [restart, spec, scope] = process.steps;
  return (
    <Section id="proceso" ghost="03" label={process.label}>
      <h2 className="sr-only">Proceso</h2>
      <ol>
        <Step step={restart}>
          <p className="rounded-[var(--radius-xl)] bg-[#E6E5DF] p-7 font-display text-[40px] font-extrabold leading-[1.02] tracking-[-1.8px] text-[#111] md:p-14 md:text-[84px] md:leading-[.98] md:tracking-[-4px]">{restart.question}</p>
        </Step>

        <Step step={spec}>
          <div className="md:hidden">
            <MobileCarousel
              label="Lo que mostró la spec"
              desktop=""
              items={process.audit.map((row) => ({
                key: row.before,
                content: (
                  <div className={`${card} flex h-full flex-col overflow-hidden`}>
                    <div className="p-5">
                      <p className="text-[13px] text-[var(--color-text-secondary)]">{process.auditHeaders[0]}</p>
                      <p className="mt-1 text-[17px] leading-[1.45] text-[var(--color-text-secondary)]">{row.before}</p>
                    </div>
                    <div className="flex-1 border-t border-[var(--border-subtle)] bg-white/[0.05] p-5">
                      <p className="text-[13px] text-[var(--accent-light)]">{process.auditHeaders[1]}</p>
                      <p className="mt-1 font-display text-[21px] font-bold leading-[1.25]">{row.after}</p>
                    </div>
                  </div>
                ),
              }))}
            />
          </div>
          <div className={`${card} hidden overflow-hidden md:block`}>
            <table className="w-full border-collapse text-left text-[15px] leading-[1.5]">
              <caption className="border-b border-[var(--border-subtle)] px-4 py-4 text-left text-[12px] uppercase tracking-[3px] text-[var(--color-text-secondary)] md:px-6">{process.auditTitle}</caption>
              <thead>
                <tr className="text-[12px] uppercase tracking-[1.5px] text-[var(--color-text-secondary)]">
                  {process.auditHeaders.map((h) => <th key={h} scope="col" className="px-4 py-3 font-medium md:px-6">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {process.audit.map((row) => (
                  <tr key={row.before} className="border-t border-[var(--border-subtle)] align-top">
                    <td className="w-1/2 px-4 py-4 text-[var(--color-text-secondary)] md:px-6">{row.before}</td>
                    <td className="w-1/2 px-4 py-4 font-medium md:px-6">{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Step>

        <Step step={scope}>
          <MobileTabs
            label="Alcance"
            desktop="md:grid-cols-[3fr_2fr] md:gap-4"
            tabs={process.scope.map((col, i) => ({
              label: col.title,
              content: (
                <div className={`h-full p-6 md:p-8 ${i === 0 ? accentCard : card}`}>
                  <h4 className="font-display text-[24px] font-extrabold leading-tight">{col.title}</h4>
                  <ul className="mt-4 flex flex-col gap-3">
                    {col.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[16px] leading-[1.5]">
                        <span aria-hidden="true" className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full ${i === 0 ? "bg-[var(--on-accent)]" : "bg-[var(--accent-light)]"}`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ),
            }))}
          />
        </Step>

        <Step step={process.ai.step}>
          <MobileTabs
            label="Reparto del trabajo con IA"
            desktop="md:grid-cols-2 md:gap-4"
            tabs={process.ai.columns.map((col) => ({
              label: col.title,
              content: (
                <div className={`h-full p-6 md:p-8 ${card}`}>
                  <h4 className="font-display text-[24px] font-extrabold leading-tight">{col.title}</h4>
                  <ul className="mt-4 flex flex-col gap-3">
                    {col.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[16px] leading-[1.5]">
                        <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-light)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ),
            }))}
          />
          <div className={`mt-4 p-6 md:p-8 ${accentCard}`}>
            <p className="text-[15px] font-medium">{process.ai.fixLabel}</p>
            <p className="mt-3 max-w-[760px] font-display text-[24px] font-extrabold leading-[1.15] tracking-[-.5px] md:text-[32px]">{process.ai.fixTitle}</p>
            <p className="mt-4 max-w-[720px] text-[17px] leading-[1.55]">{process.ai.fixBody}</p>
          </div>
        </Step>
      </ol>
    </Section>
  );
}

export function DutySolution() {
  const { solution } = duty;
  return (
    <Section id="solucion" ghost="04" label={solution.label}>
      <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-16">
        <h2 className={h2}>{solution.title}</h2>
        <p className={lead}>{solution.paragraph}</p>
      </div>

      <div className="mt-12">
        <MobileCarousel
          ordered
          label="El recorrido, paso a paso"
          desktop="md:grid-cols-2 md:gap-x-4 md:gap-y-10"
          items={solution.flow.map((step, i) => ({
            key: step.id,
            content: (
              <>
                <LensFrame screen={dutyScreens[step.id]} sizes={HALF} />
                <h3 className="mt-5 font-display text-[24px] font-bold leading-tight md:text-[22px]"><span className="text-[var(--accent-light)]">{i + 1}.</span> {step.title}</h3>
                <p className="mt-2 text-[17px] leading-[1.5] text-[var(--color-text-secondary)] md:text-[16px] md:leading-[1.6]">{step.body}</p>
              </>
            ),
          }))}
        />
      </div>

      <DutyPrototype content={solution.prototype} />

      <div className="mt-20 md:mt-28">
        <MobileCarousel
          label="Decisiones de diseño"
          desktop="md:grid-cols-1 md:gap-24"
          items={solution.decisions.map((d) => ({
            key: d.title,
            content: (
              <div className="flex h-full flex-col max-md:rounded-[var(--radius-xl)] max-md:border max-md:border-[var(--border-subtle)] max-md:bg-white/[0.04] max-md:p-4">
                <div className="grid gap-3 md:grid-cols-2 md:gap-16">
                  <h3 className={h3}>{d.title}</h3>
                  <p className="text-[17px] leading-[1.5] text-[var(--color-text-secondary)] md:text-[18px] md:leading-[1.6]">{d.body}</p>
                </div>
                <div className="mt-6 max-md:mt-auto max-md:pt-6 md:mt-8">
                  {d.compare && (
                    <div className="hidden md:block">
                      <LensCompare
                        label="Comparar modo noche y modo día"
                        left={{ label: d.screens[0].label, screen: dutyScreens[d.screens[0].id] }}
                        right={{ label: d.screens[1].label, screen: dutyScreens[d.screens[1].id] }}
                      />
                    </div>
                  )}
                  <div className={d.compare ? "md:hidden" : ""}>
                  <MobileTabs
                    label={d.title}
                    desktop="md:grid-cols-2 md:gap-4"
                    tabs={d.screens.map((s) => ({ label: s.label, content: <LensFrame screen={dutyScreens[s.id]} sizes={HALF} /> }))}
                  />
                  </div>
                </div>
              </div>
            ),
          }))}
        />
      </div>
    </Section>
  );
}

export function DutyResults() {
  const { results } = duty;
  return (
    <Section id="resultado" ghost="05" label={results.label}>
      <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-16">
        <h2 className={h2}>{results.title}</h2>
        <p className={lead}>{results.paragraph}</p>
      </div>

      <div className={`mt-12 p-6 md:p-10 ${accentCard}`}>
        <p className="text-[15px] font-medium">{results.questionLabel}</p>
        <p className="mt-3 max-w-[760px] font-display text-[30px] font-extrabold leading-[1.1] tracking-[-1px] md:text-[48px] md:tracking-[-1.5px]">{results.question}</p>
      </div>
      <div className="mt-4">
        <MobileCarousel
          label="Qué voy a mirar en la prueba"
          desktop="md:grid-cols-3 md:gap-4"
          items={results.checks.map((c) => ({
            key: c.title,
            content: (
              <div className={`${card} h-full p-6`}>
                <h3 className="font-display text-[22px] font-bold leading-tight md:text-[20px]">{c.title}</h3>
                <p className="mt-3 text-[17px] leading-[1.5] text-[var(--color-text-secondary)] md:text-[15px] md:leading-[1.6]">{c.body}</p>
              </div>
            ),
          }))}
        />
      </div>

      <div className="mt-20 md:mt-28">
        <p className="text-[12px] uppercase tracking-[3px] text-[var(--accent-light)]">{results.eyebrow}</p>
        <div className="mt-4 grid gap-6 md:grid-cols-2 md:gap-16">
          <h3 className="font-display text-[32px] font-extrabold leading-[1.1] tracking-[-1px] md:text-[40px]">{results.learningTitle}</h3>
          <div>
            <p className={lead}>{results.learning}</p>
            <a href={results.behance.href} target="_blank" rel="noopener noreferrer" className={`${brutalistButtonAlt} mt-8 w-full bg-transparent sm:w-auto`}>{results.behance.label}</a>
          </div>
        </div>
      </div>
    </Section>
  );
}

// El próximo caso publicado (saltea los que están en construcción).
export function DutyNextCase() {
  const next = featuredProjects.find((p) => p.slug !== duty.slug && p.status === "live");
  if (!next) return null;
  return (
    <section aria-label="Siguiente caso" className="pt-20 md:pt-[120px]">
      <div className={container}>
        <SectionLabel>Siguiente caso</SectionLabel>
        <div className="mt-8"><ProjectCard project={next} /></div>
      </div>
    </section>
  );
}
