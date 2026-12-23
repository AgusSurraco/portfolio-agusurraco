"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = { label: string; items: { key: string; content: ReactNode }[]; desktop: string; ordered?: boolean };

const arrow =
  "flex h-12 w-12 items-center justify-center border-2 border-[var(--border-strong)] text-xl outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-light)] active:bg-white active:text-[var(--color-bg-base)] disabled:opacity-30";

// Celular: carrusel con la próxima tarjeta asomada. Desde tablet: grilla (clases en `desktop`).
export function MobileCarousel({ label, items, desktop, ordered = false }: Props) {
  const track = useRef<HTMLElement | null>(null);
  const [index, setIndex] = useState(0);
  const List = ordered ? "ol" : "ul";

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      setIndex(Math.round((el.scrollLeft / max) * (items.length - 1)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [items.length]);

  function go(next: number) {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: (max * next) / (items.length - 1), behavior: calm ? "auto" : "smooth" });
  }

  return (
    <div role="group" aria-label={label}>
      <List
        ref={(el: HTMLElement | null) => { track.current = el; }}
        className={`-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto overscroll-x-contain px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:overflow-visible md:px-0 ${desktop}`}
      >
        {items.map((item) => (
          <li key={item.key} className="w-[88%] shrink-0 snap-start md:w-auto">{item.content}</li>
        ))}
      </List>
      <div className="mt-5 flex items-center justify-between md:hidden">
        <p className="flex items-center gap-3 text-[15px] text-[var(--color-text-secondary)]">
          <span aria-hidden="true" className="flex gap-1.5">
            {items.map((item, i) => <span key={item.key} className={`h-1.5 rounded-full motion-safe:transition-all ${i === index ? "w-6 bg-[var(--accent-light)]" : "w-1.5 bg-white/30"}`} />)}
          </span>
          <span aria-live="polite">{index + 1} de {items.length}</span>
        </p>
        <div className="flex gap-2">
          <button type="button" aria-label="Anterior" disabled={index === 0} onClick={() => go(index - 1)} className={arrow}>←</button>
          <button type="button" aria-label="Siguiente" disabled={index === items.length - 1} onClick={() => go(index + 1)} className={arrow}>→</button>
        </div>
      </div>
    </div>
  );
}
