import Image from "next/image";
import { Header } from "@/components/layout/header";
import { sparkButton } from "@/components/ui/button";
import { FoldText } from "@/components/ui/fold-text";
import { container } from "@/components/ui/section";

const meta = [
  { label: "Experiencia", value: "6 años" },
  { label: "En producción", value: "El Salvador: Turismo\nPerú: Ambiente\nArgentina: RAFAM y turnos de la Ciudad" },
  { label: "Liderazgo", value: "Equipos en Julasoft, DeVP y Economía PBA" },
  { label: "Base", value: "Buenos Aires" },
];

const handles = ["-left-2 -top-2", "-right-2 -top-2", "-left-2 -bottom-2", "-right-2 -bottom-2"];
const titleSize = "clamp(56px, 16.5vw, 112px)";
const titleStyle = { letterSpacing: "-0.045em", lineHeight: 0.92 };

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-[var(--color-bg-base)]">
      <Header />
      <div className={`${container} grid gap-14 pb-12 pt-[123px] lg:grid-cols-[1fr_340px] lg:items-center lg:gap-10 lg:pb-16 lg:pt-[139px]`}>
        <div className="flex flex-col items-start">
          <h1>
            <span className="block text-lg font-medium leading-6 text-white/90 md:text-[22px]">Agustina “Neky” Surraco</span>
            <span className="sr-only">, Product Designer</span>
            <span aria-hidden="true" className="mt-4 block whitespace-nowrap font-display">
              <span className="block"><FoldText text="Product" fontSize={titleSize} color="#ffffff" style={titleStyle} /></span>
              <span className="block"><FoldText text="Designer" fontSize={titleSize} color="var(--spark)" style={titleStyle} /></span>
            </span>
          </h1>
          <p className="mt-6 text-base font-medium leading-6 text-white/90 md:text-lg">UX/UI · Desarrollo e implementación con IA</p>
          <p className="mt-4 max-w-[540px] text-[22px] leading-[32px] tracking-[-.3px] text-white/80 md:text-[26px] md:leading-[38px]">
            Hola, soy Neky. Mis diseños están en producción en{" "}
            <strong className="whitespace-nowrap font-semibold text-[var(--spark)]">tres países</strong>. Con IA, también llevo mis ideas a código.
          </p>
          <a href="#proyectos" className={`${sparkButton} mt-9`}>Ver proyectos</a>
        </div>

        {/* Retrato con el mismo lenguaje que las ilustraciones de los casos: bloque de color, marco de selección y cursor */}
        <div className="relative mx-auto w-full max-w-[300px] pb-6 lg:max-w-none">
          <div aria-hidden="true" className="absolute -left-4 bottom-1 top-6 w-[72%] bg-[var(--spark)] lg:-left-6" />
          <div className="relative aspect-[340/420] border-[3px] border-[var(--accent)]">
            <div className="h-full w-full overflow-hidden">
              <Image src="/images/home/hero-portrait.png" alt="Retrato de Agustina Neky Surraco" width={680} height={840} priority sizes="340px" className="h-full w-full object-cover" />
            </div>
            {handles.map((position) => <span key={position} aria-hidden="true" className={`absolute h-3.5 w-3.5 border-[3px] border-[var(--accent)] bg-white ${position}`} />)}
          </div>
          <div aria-hidden="true" className="absolute -right-2 bottom-0 flex items-start lg:-right-6">
            <svg width="34" height="34" viewBox="0 0 44 44" className="-mr-1 -mt-5"><path d="M4 4l12 34 6-14 14-6z" fill="var(--accent)" stroke="var(--color-bg-base)" strokeWidth="3" strokeLinejoin="round" /></svg>
            <span className="rounded-[var(--radius-md)] bg-[var(--accent)] px-3.5 py-1.5 text-base font-semibold text-[var(--on-accent)]">Neky</span>
          </div>
        </div>
      </div>

      <div className={container}>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[var(--border-subtle)] py-7 md:grid-cols-[auto_1.5fr_1.2fr_auto] md:gap-x-12">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="text-[12px] uppercase tracking-[2px] text-[var(--spark)]">{item.label}</dt>
              <dd className="mt-2 whitespace-pre-line text-base leading-6 text-white/90">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
