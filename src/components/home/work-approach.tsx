"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { homeContent } from "@/content/home";
import { Section, card } from "@/components/ui/section";

const accentCard = "rounded-[var(--radius-xl)] bg-[var(--accent)] text-[var(--on-accent)]";
const normal = { box: card, num: "text-[var(--accent-light)]", divider: "bg-[var(--accent-light)]", body: "text-white/70" };
const highlighted = { box: accentCard, num: "text-[color-mix(in_srgb,var(--on-accent)_60%,transparent)]", divider: "bg-[var(--on-accent)]", body: "text-[var(--on-accent)]" };

function RevealArticle({ index, className, children }: { index: number; className: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { setVisible(true); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <article ref={ref} style={{ transitionDelay: `${index * 110}ms` }} className={`${className} motion-safe:transition-all motion-safe:duration-500 motion-safe:ease-out ${visible ? "motion-safe:opacity-100 motion-safe:translate-y-0" : "motion-safe:opacity-0 motion-safe:translate-y-5"}`}>{children}</article>;
}

export function WorkApproach() {
  return (
    <Section id="workflow" ghost="03" label="03 — Cómo trabajo">
      <h2 className="mt-10 font-display text-[40px] font-extrabold leading-[1.1] tracking-[-1.5px] md:text-[56px]">Cómo trabajo</h2>
      <div className="mb-20 mt-10 grid grid-cols-1 gap-3 md:mb-[120px] md:grid-cols-2">
        {homeContent.approach.map(({ number, title, body, link }, i) => {
          const c = i === homeContent.approach.length - 1 ? highlighted : normal;
          return (
            <RevealArticle key={number} index={i} className={`flex w-full flex-col items-start p-6 lg:p-8 ${c.box}`}>
              <span className={`font-display text-[40px] font-extrabold leading-none lg:text-[64px] ${c.num}`}>{number}</span>
              <h3 className="mt-4 text-[22px] leading-tight lg:text-[26px]">{title}</h3>
              <div className={`my-4 h-0.5 w-[40px] ${c.divider}`} />
              <p className={`max-w-[390px] text-[18px] leading-[28px] tracking-[-.18px] ${c.body}`}>{body}</p>
              {link && <a href={link.href} className="mt-auto inline-flex min-h-[44px] items-center pt-2 text-base font-medium text-[var(--accent-light)]! underline! underline-offset-4 outline-none hover:text-white! focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-light)]">{link.label}</a>}
            </RevealArticle>
          );
        })}
      </div>
    </Section>
  );
}
