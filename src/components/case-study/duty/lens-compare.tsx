"use client";
import Image from "next/image";
import { useState } from "react";
import type { DutyScreen } from "@/content/case-studies/duty";

type Side = { label: string; screen: DutyScreen };

// Comparador: arrastrar (o usar las flechas del teclado) para pasar de una versión a la otra.
export function LensCompare({ label, left, right }: { label: string; left: Side; right: Side }) {
  const [value, setValue] = useState(50);
  const image = "h-auto w-full";
  return (
    <div>
    <div className="relative rounded-[28px] border border-white/[0.18] bg-[var(--color-bg-surface-2)] p-3 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[var(--accent-light)]">
      <div className="relative overflow-hidden rounded-[18px]">
        <Image src={right.screen.src} alt={right.screen.alt} width={1708} height={960} sizes="960px" className={image} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
          <Image src={left.screen.src} alt={left.screen.alt} width={1708} height={960} sizes="960px" className={image} />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-[var(--accent)]" style={{ left: `${value}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--on-accent)]">
            <svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><path d="M7 1 1 7l6 6M15 1l6 6-6 6" /></svg>
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-label={label}
          aria-valuetext={`${value}% ${left.label}, ${100 - value}% ${right.label}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
    <div aria-hidden="true" className="mt-4 flex justify-between text-[16px]">
      <span className={value >= 50 ? "font-medium text-[var(--accent-light)]" : "text-[var(--color-text-secondary)]"}>{left.label}</span>
      <span className="text-[var(--color-text-secondary)]">Arrastrá para comparar</span>
      <span className={value < 50 ? "font-medium text-[var(--accent-light)]" : "text-[var(--color-text-secondary)]"}>{right.label}</span>
    </div>
    </div>
  );
}
