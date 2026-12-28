export type ProjectStatus = "draft" | "construction" | "live";

type Project = { slug: string; tag: string; title: string; summary: string; image: string; cardHeight: number; imageHeight: number; status: ProjectStatus; theme: string };

export const featuredProjects: Project[] = [
  { slug: "ypf-refineria", tag: "Industria · Lentes inteligentes", title: "Duty, YPF: el experto ve lo mismo que vos", summary: "Me pidieron digitalizar una planilla. Las entrevistas mostraron que el problema era otro.", image: "/images/home/ypf-duty-card.png", cardHeight: 360, imageHeight: 169, status: "live", theme: "theme-duty" },
  { slug: "postsmart", tag: "Fintech · POS", title: "PostSmart: cobrar sin confirmar dos veces", summary: "Rediseño propio del flujo de cobro para comercios que trabajan bajo presión.", image: "/images/home/postsmart-card.png", cardHeight: 442, imageHeight: 279, status: "live", theme: "theme-postsmart" },
];
