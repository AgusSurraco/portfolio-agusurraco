"use client";
import { useEffect, useState } from "react";
import { LensFrame } from "@/components/case-study/duty/lens-frame";
import { SectionLabel } from "@/components/ui/section";
import { dutyScreens, type DutyScreenId } from "@/content/case-studies/duty";

type Scenario = "atiende" | "nadie" | "sinInternet";
type Command = { say: string; to: DutyScreenId };

const SCENARIOS: { id: Scenario; label: string }[] = [
  { id: "atiende", label: "Atiende un experto" },
  { id: "nadie", label: "No atiende nadie" },
  { id: "sinInternet", label: "No hay internet" },
];

const CALL_DELAY = 2600;

function commandsFor(screen: DutyScreenId, scenario: Scenario): Command[] {
  const start: DutyScreenId = scenario === "sinInternet" ? "rutinaSinSenal" : "rutina";
  const commands: Partial<Record<DutyScreenId, Command[]>> = {
    rutina: [{ say: "ayuda", to: "llamando" }],
    rutinaSinSenal: [{ say: "ayuda", to: "sinSenal" }],
    llamando: [{ say: "cancelar", to: start }],
    llamada: [{ say: "terminar", to: "corte" }],
    corte: [{ say: "seguir", to: "llamada" }, { say: "sí, terminar", to: "resuelto" }],
    resuelto: [{ say: "sí, resuelto", to: "volver" }, { say: "todavía no", to: "grabar" }],
    volver: [{ say: "continuar", to: start }],
    sinExperto: [{ say: "reintentar", to: "llamando" }, { say: "grabar reporte", to: "grabar" }, { say: "cancelar", to: start }],
    sinSenal: [{ say: "grabar reporte", to: "grabar" }, { say: "cancelar", to: start }],
    grabar: [{ say: "listo", to: "guardado" }],
    guardado: [{ say: "volver a la rutina", to: start }],
  };
  return commands[screen] ?? [];
}

const command =
  "inline-flex min-h-[48px] items-center justify-center rounded-none border-2 px-5 font-sans text-base font-medium outline-none transition-[transform,box-shadow,background-color,color] duration-[120ms] ease-linear focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-light)]";

export function DutyPrototype({ content }: { content: { eyebrow: string; title: string; hint: string } }) {
  const [scenario, setScenario] = useState<Scenario>("atiende");
  const [screen, setScreen] = useState<DutyScreenId>("rutina");

  // Mientras llama, el experto atiende (o no) solo.
  useEffect(() => {
    if (screen !== "llamando") return;
    const timer = setTimeout(() => setScreen(scenario === "nadie" ? "sinExperto" : "llamada"), CALL_DELAY);
    return () => clearTimeout(timer);
  }, [screen, scenario]);

  function choose(next: Scenario) {
    setScenario(next);
    setScreen(next === "sinInternet" ? "rutinaSinSenal" : "rutina");
  }

  const commands = commandsFor(screen, scenario);

  return (
    <div className="mt-16 md:mt-24">
      <SectionLabel>{content.eyebrow}</SectionLabel>
      <h3 className="mt-5 max-w-[640px] font-display text-[28px] font-extrabold leading-[1.15] tracking-[-1px] md:text-[36px]">{content.title}</h3>

      <div role="group" aria-label="Qué pasa en la planta" className="mt-8 flex flex-wrap gap-2">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={scenario === s.id}
            onClick={() => choose(s.id)}
            className={`min-h-[44px] rounded-full border px-5 text-[15px] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-light)] motion-safe:transition-colors ${scenario === s.id ? "border-transparent bg-[var(--accent)] font-medium text-[var(--on-accent)]" : "border-white/[0.18] bg-white/[0.06] text-white/85 hover:border-[var(--accent-light)]"}`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-6" aria-live="polite">
        <LensFrame screen={dutyScreens[screen]} sizes="(min-width: 1024px) 960px, 100vw" />
      </div>

      <div className="mt-8 flex min-h-[54px] flex-wrap items-center gap-x-5 gap-y-4">
        <span className="text-[15px] text-[var(--color-text-secondary)]">{screen === "llamando" ? "Esperá, o decí:" : "Decí:"}</span>
        {commands.map((c, i) => (
          <button
            key={c.say}
            type="button"
            onClick={() => setScreen(c.to)}
            className={`${command} ${i === 0 ? "border-white bg-transparent shadow-[6px_6px_0_0_var(--accent-light)] hover:bg-white hover:text-[var(--color-bg-base)]" : "border-[var(--border-strong)] bg-transparent hover:bg-white hover:text-[var(--color-bg-base)]"} active:translate-x-1 active:translate-y-1 active:shadow-none`}
          >
            «{c.say}»
          </button>
        ))}
      </div>
      <p className="mt-5 text-sm text-[var(--color-text-secondary)]">{content.hint}</p>
    </div>
  );
}
