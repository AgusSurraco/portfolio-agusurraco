import { HomePage } from "@/components/home/home";
import { JsonLd, buildMetadata, personJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  type: "website",
  title: "Agustina Surraco | Product Designer UX/UI en Buenos Aires",
  description: "Soy Neky Surraco, Product Designer UX/UI. Llevo productos de la estrategia al MVP, con criterio de negocio e IA en el proceso. Mirá mis casos de estudio.",
  path: "/",
  image: "/images/og/home.jpg",
  imageAlt: "Agustina Surraco, Product Designer UX/UI en Buenos Aires",
});

export default function Home() { return <><JsonLd data={personJsonLd} /><HomePage /></>; }
