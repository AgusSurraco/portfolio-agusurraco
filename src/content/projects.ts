export type ProjectStatus = "draft" | "construction" | "live";

export const featuredProjects: { slug: string; tag: string; title: string; image: string; cardHeight: number; imageHeight: number; status: ProjectStatus; theme: string }[] = [
  { slug: "postsmart", tag: "UX/UI · Post App", title: "UXUI y rediseño - Punto de venta", image: "/images/home/postsmart-card.png", cardHeight: 442, imageHeight: 279, status: "live", theme: "theme-postsmart" },
  { slug: "ypf-refineria", tag: "Producto · Lentes inteligentes", title: "Diseño de producto - YPF Refinería", image: "/images/home/ypf-duty-card.png", cardHeight: 330, imageHeight: 169, status: "live", theme: "theme-duty" },
  { slug: "telemedify", tag: "UX/UI · Web App", title: "UXUI y rediseño - Telemedify", image: "/images/home/telemedify-card.png", cardHeight: 442, imageHeight: 279, status: "construction", theme: "theme-nk" },
];
