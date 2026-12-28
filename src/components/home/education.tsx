import { Section } from "@/components/ui/section";
import { education } from "@/content/education";

export function EducationSection() {
  return (
    <Section id="formacion" ghost="04" label="04 — Formación">
      <h2 className="mt-10 font-display text-[40px] font-extrabold leading-[1.1] tracking-[-1.5px] md:text-[56px]">Formación</h2>
      <ul className="mb-20 mt-10 border-b border-[var(--border-subtle)] md:mb-[120px]">
        {education.map((item) => (
          <li key={item.title} className={`flex flex-col gap-1 border-t border-[var(--border-subtle)] md:flex-row md:items-baseline md:justify-between md:gap-8 ${item.featured ? "py-7" : "py-5"}`}>
            <div>
              <h3 className={item.featured ? "font-display text-[24px] font-extrabold leading-[1.2] tracking-[-.5px] text-[var(--accent-light)] md:text-[30px]" : "text-[18px] font-medium leading-[26px] text-white/90"}>{item.title}</h3>
              <p className="mt-1 text-base leading-6 text-white/70">{item.institution}</p>
            </div>
            <p className="shrink-0 text-base leading-6 text-white/70">{item.years}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
