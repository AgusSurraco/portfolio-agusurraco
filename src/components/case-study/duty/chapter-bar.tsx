"use client";
import { useEffect, useState } from "react";

type Item = { id: string; number: string; label: string };

// Solo celular: muestra en qué capítulo estás y permite saltar a otro.
export function ChapterBar({ label, items }: { label: string; items: Item[] }) {
  const [active, setActive] = useState(-1);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const footer = document.getElementById("contacto");
      if (footer && footer.getBoundingClientRect().top < window.innerHeight * 0.6) return setActive(-1);
      let current = -1;
      items.forEach((item, i) => {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [items]);

  const shown = active >= 0;
  return (
    <nav
      aria-label={label}
      className={`fixed inset-x-0 top-[83px] z-30 flex h-11 items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--color-bg-base)] pl-4 pr-2 md:hidden motion-safe:transition-[opacity,visibility] motion-safe:duration-200 ${shown ? "visible opacity-100" : "invisible opacity-0"}`}
    >
      <p className="text-[15px] font-medium">
        <span className="text-[var(--accent-light)]">{items[Math.max(active, 0)].number}</span> {items[Math.max(active, 0)].label}
      </p>
      <ul className="flex">
        {items.map((item, i) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-label={item.label}
              aria-current={i === active ? "true" : undefined}
              className="flex h-11 w-9 items-center justify-center outline-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent-light)]"
            >
              <span aria-hidden="true" className={`h-1 w-7 rounded-full ${i <= active ? "bg-[var(--accent-light)]" : "bg-white/25"}`} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
