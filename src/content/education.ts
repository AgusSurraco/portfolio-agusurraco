export type Education = {
  title: string;
  institution: string;
  years: string;
  category: "Título de grado" | "Seminario de posgrado" | "Curso";
  /** El más importante: se muestra más grande. */
  featured?: boolean;
};

/** Una sola lista: la usan la sección Formación y los datos que lee Google. */
export const education: Education[] = [
  { title: "Seminario de Posgrado en Diseño de Experiencia (UX)", institution: "Universidad Nacional de La Plata", years: "2026", category: "Seminario de posgrado", featured: true },
  { title: "UX Research generativo: de la data a la acción", institution: "Somos Edison", years: "2025", category: "Curso" },
  { title: "Introducción al Testing Manual", institution: "Ministerio de Hacienda y Finanzas PBA", years: "2023", category: "Curso" },
  { title: "Diseño UX", institution: "Digital House", years: "2021–2022", category: "Curso" },
  { title: "Programador Web inicial (Nivel I)", institution: "Universidad Tecnológica Nacional (UTN)", years: "2020", category: "Curso" },
  { title: "Diseño UX/UI", institution: "Coderhouse", years: "2019–2020", category: "Curso" },
  { title: "Diseño en Comunicación Visual", institution: "Universidad Nacional de La Plata", years: "2007–2015", category: "Título de grado" },
];
