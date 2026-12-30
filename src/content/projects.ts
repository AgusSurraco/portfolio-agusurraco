export type ProjectStatus = "draft" | "construction" | "live";

type Project = { slug: string; tag: string; title: string; summary: string; image: string; cardHeight: number; imageHeight: number; status: ProjectStatus; theme: string; /** Aviso corto sobre la imagen. */ badge?: string; /** Logo de la empresa para la que se hizo el proyecto. */ logo?: { src: string; alt: string; width: number; height: number } };

export const featuredProjects: Project[] = [
  { slug: "inspecciones-rnt", tag: "Gobierno · App móvil", title: "Inspecciones sin papel: cargar una sola vez", summary: "Una app para que las inspectoras de turismo de El Salvador carguen cada visita en el lugar.", image: "/images/home/inspecciones-rnt-card.webp", cardHeight: 360, imageHeight: 169, status: "live", badge: "En uso", theme: "theme-rnt", logo: { src: "/images/rnt/julasoft.webp", alt: "Julasoft", width: 291, height: 47 } },
  { slug: "ypf-refineria", tag: "Industria · Lentes inteligentes", title: "Duty, YPF: el experto ve lo mismo que vos", summary: "Me pidieron digitalizar una planilla. Las entrevistas mostraron que el problema era otro.", image: "/images/home/ypf-duty-card.png", cardHeight: 360, imageHeight: 169, status: "live", theme: "theme-duty" },
  { slug: "postsmart", tag: "Fintech · POS", title: "PostSmart: cobrar sin confirmar dos veces", summary: "Proyecto propio: un flujo de cobro para comercios que trabajan bajo presión.", image: "/images/home/postsmart-card.png", cardHeight: 442, imageHeight: 279, status: "live", theme: "theme-postsmart" },
];
