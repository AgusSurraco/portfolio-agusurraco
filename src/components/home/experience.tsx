import { Section } from "@/components/ui/section";
import { experience } from "@/content/experience";

export function ExperienceSection() {
  return (
    <Section id="experiencia" ghost="02" label="02 — Experiencia">
      <h2 className="mt-10 font-display text-[40px] font-extrabold leading-[1.1] tracking-[-1.5px] md:text-[56px]">Experiencia</h2>
      <ul className="mt-10 border-b border-[var(--border-subtle)]">
        {experience.map((job) => (
          <li key={job.company} className="grid gap-3 border-t border-[var(--border-subtle)] py-7 md:grid-cols-[1fr_1.2fr_auto] md:gap-8">
            <div>
              <h3 className="font-display text-[22px] font-extrabold leading-[1.2] tracking-[-.5px]">{job.company}</h3>
              <p className="mt-1 text-base leading-6 text-white/70">{job.role}</p>
            </div>
            <p className="text-[18px] leading-[26px] text-white/90">{job.highlight}</p>
            <p className={`text-base leading-6 md:w-[104px] md:text-right ${job.years.endsWith("hoy") ? "font-semibold text-[var(--spark)]" : "text-white/70"}`}>{job.years}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
