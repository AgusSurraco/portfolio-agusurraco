"use client";
import { useState, type ReactNode } from "react";

type Props = { label: string; tabs: { label: string; content: ReactNode }[]; desktop: string };

// Celular: una opción a la vez, para comparar en el mismo lugar. Desde tablet: todas juntas.
export function MobileTabs({ label, tabs, desktop }: Props) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div role="group" aria-label={label} className="mb-3 grid auto-cols-fr grid-flow-col gap-1 rounded-full border border-white/[0.18] bg-white/[0.06] p-1 md:hidden">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`min-h-[44px] rounded-full px-2 text-[15px] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-light)] motion-safe:transition-colors ${i === active ? "bg-[var(--accent)] font-medium text-[var(--on-accent)]" : "text-white/85"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className={`grid ${desktop}`}>
        {tabs.map((tab, i) => <div key={tab.label} className={`${i === active ? "" : "max-md:invisible"} max-md:[grid-area:1/1]`}>{tab.content}</div>)}
      </div>
    </div>
  );
}
