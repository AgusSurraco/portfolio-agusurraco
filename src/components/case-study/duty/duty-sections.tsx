import type { ReactNode } from "react";
import { DutyPrototype } from "@/components/case-study/duty/duty-prototype";
import { LensCompare } from "@/components/case-study/duty/lens-compare";
import { LensFrame } from "@/components/case-study/duty/lens-frame";
import { LensVideo } from "@/components/case-study/duty/lens-video";
import { MobileTabs } from "@/components/case-study/duty/mobile-tabs";
import { Header } from "@/components/layout/header";
import { ProjectCard } from "@/components/projects/project-card";
import { brutalistButton, brutalistButtonAlt } from "@/components/ui/button";
import { glass } from "@/components/ui/chip";
import { Section, SectionLabel, card, container } from "@/components/ui/section";
import { duty, dutyScreens } from "@/content/case-studies/duty";
import { featuredProjects } from "@/content/projects";

const h2 = "font-display text-[36px] font-extrabold leading-[1.1] tracking-[-1.5px] md:text-[48px]";
const h3 = "font-display text-[28px] font-extrabold leading-[1.15] tracking-[-1px] md:text-[36px]";
const lead = "text-[18px] leading-[1.6] text-[var(--color-text-secondary)]";
const accentCard = "rounded-[var(--radius-xl)] bg-[var(--accent)] text-[var(--on-accent)]";
const caption = "mt-3.5 text-[14px] text-white/60";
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
            <a href={hero.cta.href} className={`${brutalistButton} mt-8`}>{hero.cta.label}</a>
          </div>

          <div className="relative w-full lg:ml-6 lg:w-[460px] xl:w-[560px]">
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[320px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-mid)] opacity-[0.35] blur-[140px]" />
            <LensVideo src={hero.video} screen={dutyScreens.llamada} className="drop-shadow-[0_40px_60px_rgb(0_0_0_/_50%)]" />
          </div>
        </div>
      </div>

      <dl className={`relative ${glass} mx-auto grid w-full max-w-[960px] grid-cols-2 gap-x-6 gap-y-4 rounded-t-[20px] border-b-0 px-6 py-5 md:grid-cols-3 lg:grid-cols-5`}>
        {hero.meta.map((item) => (
          <div key={item.label}>
            <dt className="text-[12px] uppercase tracking-[1.5px] text-[var(--color-text-secondary)]">{item.label}</dt>
            <dd className="mt-1.5 text-[15px] leading-[1.45] text-white/90">{item.value}</dd>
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
            <p className="font-sans text-[40px] font-bold leading-none tracking-[-1.5px] md:text-[56px]">{context.bigCard.title}</p>
            <p className="mt-4 text-base">{context.bigCard.body}</p>
          </div>
          {context.cards.map((c) => (
            <div key={c.title} className={`${card} p-5 md:p-6`}>
              <p className="font-display text-[20px] font-bold leading-tight md:text-[24px]">{c.title}</p>
              <p className="mt-2 text-[15px] leading-[1.5] text-[var(--color-text-secondary)]">{c.body}</p>
            </div>
          ))}
        </div>
      </div>

      <hr className="my-12 border-0 border-t border-[var(--border-subtle)] md:my-16" />

      <div className="grid gap-4 md:grid-cols-[414fr_470fr] md:gap-[76px]">
        <h3 className={h3}>{context.rejected.title}</h3>
        <p className={lead}>{context.rejected.body}</p>
      </div>
      <figure className="mt-10">
        <MobileTabs
          label="Pantallas de la primera solución"
          desktop="md:grid-cols-2 md:gap-4"
          tabs={context.rejected.screens.map((s) => ({ label: s.label, content: <LensFrame screen={dutyScreens[s.id]} sizes={HALF} /> }))}
        />
        <figcaption className={caption}>{context.rejected.caption}</figcaption>
      </figure>
    </Section>
  );
}

export function DutyProblem() {
  const { problem } = duty;
  return (
    <section id="problema" aria-labelledby="problema-titulo" className="mt-20 scroll-mt-[83px] md:mt-[120px]">
      <div className="relative h-[580px] overflow-hidden bg-[#0F1214] md:h-auto md:aspect-[1400/680] md:max-h-[max(820px,43vw)] md:w-full">
        {/* eslint-disable-next-line @next/next/no-img-element -- SVG animado: next/image no aporta nada acá */}
        <img src={problem.image} alt={problem.alt} width={1400} height={760} loading="lazy" className="absolute inset-x-0 bottom-0 h-[min(400px,97.4vw)] w-full object-cover object-[100%_100%] md:h-full md:object-[50%_100%]" />
        <div className={`relative pt-12 md:pt-[7vw] ${container}`}>
          <SectionLabel>{problem.label}</SectionLabel>
          <h2 id="problema-titulo" className="mt-6 max-w-[320px] font-display text-[40px] font-extrabold leading-[1.04] tracking-[-1.8px] md:max-w-[28vw] md:text-[clamp(36px,5vw,72px)] md:tracking-[-3px] xl:max-w-[360px]">{problem.title}</h2>
        </div>
      </div>

      <div className={`pt-12 md:pt-20 ${container}`}>
        <div className={`p-7 pb-8 md:p-12 ${accentCard}`}>
          <p className="font-display text-[32px] font-extrabold leading-[1.08] tracking-[-1.2px] md:text-[52px] md:leading-[1.05] md:tracking-[-2px]">{problem.finding}</p>
          <p className="mt-6 text-[15px] font-medium md:mt-10 md:text-base">{problem.attribution}</p>
        </div>

        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {problem.cards.map((c, i) => (
            <li key={c.title} className={`p-6 ${card}`}>
              <p aria-hidden="true" className="text-[18px] font-bold text-[var(--accent-light)]">0{i + 1}</p>
              <h3 className="mt-3 font-display text-[21px] font-bold leading-tight">{c.title}</h3>
              <p className="mt-2 text-[16px] leading-[1.55] text-[var(--color-text-secondary)]">{c.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col gap-6 md:mt-16 md:flex-row md:gap-7">
          <span aria-hidden="true" className="flex h-[60px] w-[60px] shrink-0 justify-center gap-2 rounded-[14px] bg-[var(--accent)] pt-[14px]">
            <span className="h-[18px] w-2 rounded-[2px] bg-[var(--on-accent)]" />
            <span className="h-[18px] w-2 rounded-[2px] bg-[var(--on-accent)]" />
          </span>
          <p className="text-pretty text-[28px] font-light leading-[1.3] tracking-[-.5px] md:text-[42px]">{problem.question}</p>
        </div>
      </div>
    </section>
  );
}

function Step({ step, children }: { step: { title: string; tag: string; body: string }; children?: ReactNode }) {
  return (
    <li className="pt-14 md:pt-[76px]">
      <div className="flex flex-col items-start gap-4 border-b border-[var(--border-subtle)] pb-[18px] md:flex-row md:items-center md:justify-between">
        <h3 className="font-display text-[26px] font-extrabold leading-tight tracking-[-.5px] md:text-[28px]">{step.title}</h3>
        <span className="shrink-0 rounded-full border border-white/25 px-4 py-1 text-[13px] text-[var(--color-text-secondary)]">{step.tag}</span>
      </div>
      <p className={`mt-6 max-w-[680px] ${lead}`}>{step.body}</p>
      {children && <div className="mt-8">{children}</div>}
    </li>
  );
}

function Flow({ rows }: { rows: typeof duty.process.flow.rows }) {
  return (
    <div className="flex flex-col gap-8 lg:gap-4">
      {rows.map((row, r) => (
        <div key={row.label} className="grid gap-3 lg:grid-cols-[62px_1fr] lg:items-center lg:gap-6">
          <h4 className="text-[15px] font-medium leading-[1.3] text-[var(--color-text-secondary)]">{row.label}</h4>
          <ol className="grid gap-[22px] md:grid-cols-4 md:gap-[18px] lg:gap-[26px]">
            {row.steps.map((s, i) => (
              <li
                key={s.title}
                className={`relative rounded-[14px] border p-4 text-[15px] leading-[1.45] ${s.highlight ? "border-transparent bg-[var(--accent)] text-[var(--on-accent)]" : `${r ? "border-[var(--accent-light)]" : "border-white/20"} bg-[var(--color-bg-surface-2)] text-[var(--color-text-secondary)]`}`}
              >
                <strong className={`block font-display text-[17px] font-bold leading-[1.3] ${s.highlight ? "" : "text-[var(--color-text-primary)]"}`}>{s.title}</strong>
                {s.body}
                {i < row.steps.length - 1 && <span aria-hidden="true" className="absolute left-[26px] top-full h-[23px] w-0.5 bg-white/50 md:left-full md:top-1/2 md:h-0.5 md:w-[19px] lg:w-[27px]" />}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

function ListCard({ title, items, strong = false }: { title: string; items: string[]; strong?: boolean }) {
  return (
    <div className={`h-full p-6 md:p-8 ${card} ${strong ? "border-[var(--accent-light)]!" : ""}`}>
      <h4 className="font-display text-[24px] font-extrabold leading-tight">{title}</h4>
      <ul className="mt-4 flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-[16px] leading-[1.5]">
            <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-light)]" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Tabla en computadora; en celular, cada fila es un bloque con sus títulos. */
function PlainTable({ caption: title, headers, rows, strongColumn }: { caption: string; headers: string[]; rows: string[][]; strongColumn: number }) {
  return (
    <table className="w-full border-collapse text-left text-[16px] leading-[1.5]">
      <caption className="sr-only">{title}</caption>
      <thead className="max-md:sr-only">
        <tr>{headers.map((h) => <th key={h} scope="col" className="border-b border-white/40 pb-3 pr-5 text-[14px] font-medium text-[var(--color-text-secondary)]">{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[0]} className="border-b border-[var(--border-subtle)] align-top max-md:block max-md:py-4">
            {row.map((cell, i) => (
              <td key={headers[i]} className={`max-md:block max-md:py-1 md:py-4 md:pr-5 ${headers.length === 2 ? "md:w-1/2" : "md:w-1/3"} ${i === strongColumn ? "text-[var(--color-text-primary)]" : "text-[var(--color-text-secondary)]"}`}>
                <span aria-hidden="true" className="block text-[14px] text-[var(--accent-light)] md:hidden">{headers[i]}</span>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function DutyProcess() {
  const { process } = duty;
  return (
    <Section id="proceso" ghost="03" label={process.label}>
      <h2 className={`mt-10 ${h2}`}>{process.title}</h2>
      <p className={`mt-6 max-w-[760px] ${lead}`}>{process.lead}</p>
      <ol>
        <Step step={process.interviews} />
        <Step step={process.flow}><Flow rows={process.flow.rows} /></Step>
        <Step step={process.spec}>
          <PlainTable caption={process.auditTitle} headers={process.auditHeaders} rows={process.audit.map((row) => [row.before, row.after])} strongColumn={1} />
        </Step>
        <Step step={process.mvp}>
          <MobileTabs label="Alcance" desktop="md:grid-cols-[3fr_2fr] md:gap-4" tabs={process.scope.map((col, i) => ({ label: col.title, content: <ListCard {...col} strong={i === 0} /> }))} />
        </Step>
        <Step step={process.ai}>
          <MobileTabs label="Reparto del trabajo con IA" desktop="md:grid-cols-2 md:gap-4" tabs={process.aiColumns.map((col, i) => ({ label: col.title, content: <ListCard {...col} strong={i === 1} /> }))} />
        </Step>
      </ol>
    </Section>
  );
}

function Decision({ decision, number }: { decision: (typeof duty.solution.decisions)[number]; number: number }) {
  const [first, second] = decision.screens;
  const reasons = [
    { label: "Problema", text: decision.problem },
    { label: "Decidí", text: decision.choice, main: true },
    ...(decision.tradeoff ? [{ label: "Resigné", text: decision.tradeoff }] : []),
  ];
  return (
    <article id={`decision-${number}`} className="scroll-mt-[131px] pt-[76px] first:pt-14 md:scroll-mt-[107px] md:pt-[100px] md:first:pt-16">
      <div className="grid gap-6 md:grid-cols-[1fr_1.15fr] md:gap-16">
        <div>
          <p className="text-[15px] font-semibold text-[var(--accent-light)]">Decisión {number}</p>
          <h3 className={`mt-2.5 text-balance ${h3}`}>{decision.title}</h3>
        </div>
        <dl className="grid content-start gap-[18px]">
          {reasons.map((r) => (
            <div key={r.label} className={`border-l-2 pl-[18px] ${r.main ? "border-[var(--accent-light)]" : "border-[var(--border-subtle)]"}`}>
              <dt className={`text-[14px] ${r.main ? "text-[var(--accent-light)]" : "text-white/60"}`}>{r.label}</dt>
              <dd className={`mt-[3px] text-[17px] leading-[1.55] ${r.main ? "text-[var(--color-text-primary)]" : "text-[var(--color-text-secondary)]"}`}>{r.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-8 md:mt-10">
        {decision.compare && (
          <div className="hidden md:block">
            <LensCompare
              label="Comparar modo noche y modo día"
              left={{ label: first.label, screen: dutyScreens[first.id] }}
              right={{ label: second.label, screen: dutyScreens[second.id] }}
            />
          </div>
        )}
        <div className={decision.compare ? "md:hidden" : ""}>
          <MobileTabs
            label={decision.title}
            desktop="md:grid-cols-2 md:gap-4"
            tabs={decision.screens.map((s) => ({
              label: s.label,
              content: (
                <figure>
                  <LensFrame screen={dutyScreens[s.id]} sizes={HALF} />
                  <figcaption className={`hidden md:block ${caption}`}>{s.label}</figcaption>
                </figure>
              ),
            }))}
          />
        </div>
      </div>
    </article>
  );
}

export function DutySolution() {
  const { solution } = duty;
  return (
    <Section id="solucion" ghost="04" label={solution.label}>
      <div className="mt-10 grid gap-10 md:grid-cols-[414fr_470fr] md:gap-[76px]">
        <div>
          <h2 className={h2}>{solution.title}</h2>
          <p className={`mt-6 ${lead}`}>{solution.paragraph}</p>
        </div>
        <nav aria-label={solution.indexTitle} className={`self-start px-6 pb-2 pt-[22px] ${card}`}>
          <p className="mb-2 font-display text-[18px] font-bold">{solution.indexTitle}</p>
          <ol>
            {solution.decisions.map((d, i) => (
              <li key={d.title} className="border-t border-[var(--border-subtle)]">
                <a href={`#decision-${i + 1}`} className="flex min-h-[52px] items-center gap-[14px] py-2 text-[16px] leading-[1.4] outline-none underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-light)]">
                  <span aria-hidden="true" className="w-[14px] font-bold text-[var(--accent-light)]">{i + 1}</span>
                  {d.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <div id="prototipo" className="scroll-mt-[60px]">
        <DutyPrototype content={solution.prototype} />
      </div>

      <div className="mt-20 md:mt-[120px]">
        <SectionLabel>{solution.decisionsLabel}</SectionLabel>
        <h2 className={`mt-10 ${h2}`}>{solution.decisionsTitle}</h2>
        <div>
          {solution.decisions.map((d, i) => <Decision key={d.title} decision={d} number={i + 1} />)}
        </div>
      </div>
    </Section>
  );
}

export function DutyResults() {
  const { results } = duty;
  return (
    <Section id="resultado" ghost="05" label={results.label}>
      <h2 className={`mt-10 ${h2}`}>{results.title}</h2>
      <p className={`mt-6 max-w-[760px] ${lead}`}>{results.paragraph}</p>

      <div className={`mt-12 p-6 md:p-10 ${accentCard}`}>
        <p className="text-[15px] font-medium">{results.questionLabel}</p>
        <p className="mt-3 max-w-[760px] font-display text-[30px] font-extrabold leading-[1.1] tracking-[-1px] md:text-[44px] md:tracking-[-1.5px]">{results.question}</p>
      </div>
      <div className="mt-10 md:mt-[52px]">
        <PlainTable caption="Qué voy a mirar en la prueba" headers={results.checksHeaders} rows={results.checks} strongColumn={0} />
      </div>

      <div className="mt-20 md:mt-28">
        <SectionLabel>{results.eyebrow}</SectionLabel>
        <div className="mt-8 grid gap-6 md:grid-cols-[414fr_470fr] md:gap-[76px]">
          <h3 className={`text-balance ${h3}`}>{results.learningTitle}</h3>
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
  const live = featuredProjects.filter((p) => p.status === "live");
  const next = live[(live.findIndex((p) => p.slug === duty.slug) + 1) % live.length];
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
