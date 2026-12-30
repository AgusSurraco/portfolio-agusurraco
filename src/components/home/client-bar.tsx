"use client";
import { useState } from "react";
import { homeContent } from "@/content/home";

// Barra con los nombres en movimiento. Con "reducir movimiento" queda la lista quieta y completa.
export function ClientBar() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-labelledby="clientes-titulo" className="relative z-10 border-y border-[var(--border-subtle)] bg-[var(--color-bg-surface-2)]">
      <div className="flex flex-col gap-1 py-4 md:h-[88px] md:flex-row md:items-center md:gap-0 md:py-0">
        <h2 id="clientes-titulo" className="shrink-0 px-4 font-sans text-[12px] uppercase tracking-[3px] text-[var(--color-text-secondary)] md:px-8">Diseñé para</h2>
        <div className="flex min-w-0 flex-1 items-center">
          <div className="min-w-0 flex-1 overflow-hidden motion-safe:[mask-image:linear-gradient(to_right,transparent,black_32px,black_calc(100%-32px),transparent)]">
            <div style={{ animationPlayState: paused ? "paused" : "running" }} className="client-track flex w-max motion-reduce:w-auto">
              {[0, 1, 2, 3].map((copy) => (
                <ul key={copy} aria-hidden={copy > 0 || undefined} className={`flex shrink-0 items-center motion-reduce:shrink motion-reduce:flex-wrap ${copy > 0 ? "motion-reduce:hidden" : ""}`}>
                  {homeContent.clients.map((name) => (
                    <li key={name} className="flex items-center whitespace-nowrap font-display text-[22px] font-bold leading-10 tracking-[-.5px] motion-reduce:whitespace-normal md:text-[26px]">
                      <span className="px-4 md:px-6">{name}</span>
                      <span aria-hidden="true" className="text-[16px] text-[var(--accent-light)]">✦</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Mover la barra" : "Pausar la barra"} className="group flex h-12 w-12 shrink-0 items-center justify-center outline-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[var(--accent-light)] motion-reduce:hidden md:mx-4">
            <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 group-hover:border-[var(--accent-light)]">
              <svg width="12" height="12" viewBox="0 0 14 14" fill="currentColor">{paused ? <path d="M3.5 1.5v11l9-5.5z" /> : <path d="M3 2h3v10H3zM8 2h3v10H8z" />}</svg>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
