export type Job = { role: string; company: string; years: string; highlight: string };

/** Mismos datos que el CV. Si cambia uno, hay que cambiar el otro. */
export const experience: Job[] = [
  { role: "Product Designer", company: "Julasoft", years: "2025 – hoy", highlight: "Para el turismo de El Salvador: pagos digitales, de la investigación al MVP en 6 meses, y la app de inspecciones, hoy en uso." },
  { role: "UX Designer y Líder de Área, part-time", company: "Ministerio de Economía PBA", years: "2021 – hoy", highlight: "Lideré un equipo de diseño de 3 personas en RAFAM, el sistema financiero que usan los 135 municipios bonaerenses." },
  { role: "Product Designer, contrato temporal", company: "Shifta", years: "2026", highlight: "Flujos de usuario y prototipos en alta fidelidad, con Figma Make y Claude para explorar e iterar más rápido." },
  { role: "UX/UI Designer", company: "Eldar, fintech", years: "2024 – 2025", highlight: "Design System para 5 aplicaciones de medios de pago." },
  { role: "Senior UX / Product Designer", company: "DeVP, consultora (independiente)", years: "2022 – 2024", highlight: "Proyectos para YPF, Gobierno de Chile y Ciudad de Buenos Aires. Los turnos online de la Ciudad, hoy en uso, soportan 20.000 por mes." },
];
