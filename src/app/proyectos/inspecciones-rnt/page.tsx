import { Mulish } from "next/font/google";
import { CaseNav } from "@/components/case-study/case-nav";
import { NextCase } from "@/components/case-study/next-case";
import { RntContext } from "@/components/case-study/rnt/rnt-context";
import { RntHero } from "@/components/case-study/rnt/rnt-hero";
import { RntInteractions } from "@/components/case-study/rnt/rnt-interactions";
import { RntMarquee } from "@/components/case-study/rnt/rnt-marquee";
import { RntProblem } from "@/components/case-study/rnt/rnt-problem";
import { RntProcess } from "@/components/case-study/rnt/rnt-process";
import { RntResults } from "@/components/case-study/rnt/rnt-results";
import { RntSolution } from "@/components/case-study/rnt/rnt-solution";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { rnt } from "@/content/case-studies/rnt";
import { JsonLd, buildMetadata, caseJsonLd } from "@/lib/seo";
import "@/components/case-study/rnt/rnt.css";

// Tipografía de la app del ministerio, solo para la bandeja web de ejemplo.
const mulish = Mulish({ variable: "--font-mulish", subsets: ["latin"] });

const path = `/proyectos/${rnt.slug}`;
const image = "/images/og/inspecciones-rnt.jpg";

export const metadata = buildMetadata({ ...rnt.meta, path, image, imageAlt: "Una planilla de inspección en papel junto a la misma sección en la app. Inspecciones sin papel" });

export default function RntCasePage() {
  return (
    <main className={`theme-rnt ${mulish.variable}`}>
      <JsonLd data={caseJsonLd({ name: "Inspecciones sin papel, Registro Nacional de Turismo", description: rnt.meta.description, path, image, keywords: ["Product Design", "UX Research", "App móvil", "Gobierno", "Digitalización de trámites", "Turismo"] })} />
      <Header />
      <CaseNav nav={rnt.nav} wideRail />
      <div id="caso-rnt" className="rnt">
        <RntHero />
        <RntContext />
        <RntProblem />
        <RntMarquee />
        <RntProcess />
        <RntSolution />
        <RntResults />
        <RntInteractions />
      </div>
      <NextCase currentSlug={rnt.slug} />
      <div className="pt-20 md:pt-[120px]"><Footer /></div>
    </main>
  );
}
