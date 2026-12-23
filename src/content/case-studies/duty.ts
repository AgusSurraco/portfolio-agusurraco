export type DutyScreen = { src: string; alt: string };

const img = (name: string) => `/images/duty/${name}.webp`;

export const dutyScreens = {
  rutina: { src: img("rutina"), alt: "Pantalla del lente: paso 3 de 8, medí la presión de entrada. Comandos siguiente y ayuda. Con señal" },
  rutinaSinSenal: { src: img("rutina-sin-senal"), alt: "Pantalla del lente: paso 3 de 8, medí la presión de entrada. Comandos siguiente y ayuda. Sin internet" },
  llamando: { src: img("llamando"), alt: "Llamando a un experto. Cuando atienda, va a ver lo que ves. La rutina quedó en pausa" },
  llamada: { src: img("llamada"), alt: "En llamada con Laura Gómez, de Mantenimiento. Marca con un círculo una válvula roja y el subtítulo dice: cerrá la válvula roja, la que te marqué" },
  corte: { src: img("corte"), alt: "¿Terminamos la llamada? Laura sigue en línea. Comandos seguir y sí, terminar" },
  resuelto: { src: img("resuelto"), alt: "¿Pudiste resolverlo? Queda registrado para el turno siguiente. Comandos sí, resuelto y todavía no" },
  volver: { src: img("volver"), alt: "Volvemos a tu rutina, paso 3 de 8. Tu progreso quedó guardado" },
  sinExperto: { src: img("sin-experto"), alt: "No atendió ningún experto. Nadie recibió tu aviso todavía. Comandos reintentar, grabar reporte y cancelar" },
  sinSenal: { src: img("sin-senal"), alt: "Acá no hay internet. Nadie fue avisado. Grabá qué está pasando para que no se pierda" },
  sinSenalDia: { src: img("sin-senal-dia"), alt: "La misma pantalla sin internet en modo día, con fondo claro" },
  grabar: { src: img("grabar"), alt: "Contá qué pasa y dónde. Grabando, 12 segundos. Se guardan la voz, una foto y el paso de la rutina" },
  guardado: { src: img("guardado"), alt: "Reporte guardado en el lente. Todavía no lo recibió nadie. Se envía solo cuando llegues a la central" },
  turno: { src: img("turno"), alt: "El turno anterior dejó 2 reportes. Revisalos antes de tu primera rutina" },
  resumen: { src: img("resumen"), alt: "Resumen del día para el jefe: 3 reportes, 1 resuelto y 2 pendientes" },
  planillaOpciones: { src: img("planilla-opciones"), alt: "Versión de planillas digitales: ¿cuál es el estado del aire comprimido? con cuatro opciones" },
  planillaSiNo: { src: img("planilla-si-no"), alt: "Versión de planillas digitales: ¿el área de trabajo está libre de riesgos? Al responder que no, se registra una incidencia que el encargado ve al sincronizar" },
} satisfies Record<string, DutyScreen>;

export type DutyScreenId = keyof typeof dutyScreens;

export const duty = {
  slug: "ypf-refineria",
  meta: {
    title: "YPF: diseño UX para lentes inteligentes | Agustina Surraco",
    description: "Caso de estudio de Product Design: un operario pide ayuda por voz desde un lente inteligente y un experto ve lo mismo que él. Entrevistas, SDD, MVP e IA.",
  },
  nav: {
    label: "Secciones del caso",
    items: [
      { id: "contexto", number: "01", label: "Contexto" },
      { id: "problema", number: "02", label: "Problema" },
      { id: "proceso", number: "03", label: "Proceso" },
      { id: "solucion", number: "04", label: "Solución" },
      { id: "resultado", number: "05", label: "Estado" },
    ],
  },
  hero: {
    pill: "CASO DE ESTUDIO · INDUSTRIA / LENTES",
    titleLine1: "El experto ve",
    titleLine2: "lo mismo que vos.",
    subtitle: "Un operario encuentra un incidente y le falta información para resolverlo. Con Duty pide ayuda por voz, desde el lente, y lo resuelve con un experto.",
    video: "/videos/duty-llamada.mp4",
    chips: [
      { value: "5", label: "operarios entrevistados" },
      { value: "1", label: "solo punto con internet: la central" },
    ],
    meta: [
      { label: "Rol", value: "Product Designer" },
      { label: "Cliente", value: "YPF, vía consultora" },
      { label: "Año", value: "2023, rediseño 2026" },
      { label: "Duración", value: "1 año" },
      { label: "Dispositivo", value: "Lente H1, por voz" },
      { label: "Herramientas", value: "Figma - Claude" },
    ],
  },
  context: {
    label: "01 — Contexto",
    title: "Me pidieron digitalizar una planilla",
    paragraphs: [
      "Los operarios de planta completan planillas en cada rutina. Trabajé de forma independiente para una consultora, y el pedido era pasarlas a un lente inteligente que se maneja con la voz y deja las manos libres.",
      "Entrevisté a 5 operarios antes de diseñar. La planilla molestaba, pero no era lo que más les dolía.",
    ],
    bigCard: { title: "Incidentes", body: "El dolor más fuerte que apareció en las entrevistas" },
    cards: [
      { title: "Manos ocupadas", body: "El lente se maneja solo con la voz" },
      { title: "Lejos de todo", body: "Internet hay solo en la central" },
    ],
  },
  scene: {
    label: "En el campo",
    title: "Está solo, y la señal está lejos",
    image: "/images/duty/operario.svg",
    alt: "Ilustración de un operario con casco y lente inteligente que revisa una válvula junto a una bomba que pierde. La única señal está en la central, a lo lejos",
  },
  problem: {
    label: "02 — Problema",
    statement: "Cuando algo falla en el campo, el operario necesita a alguien que sepa resolverlo. Pero internet hay solo en la central, y para contactar a un experto tiene que ir hasta ahí.",
    finding: "Le falta información para resolver un incidente, y por eso busca a un experto.",
    attribution: "Hallazgo principal · Síntesis de 5 entrevistas",
    cards: [
      { title: "Sin información", body: "Tiene el problema adelante, pero no siempre sabe qué hacer con él." },
      { title: "Sin experto a mano", body: "Quien sabe está en otro lado y no ve lo que está pasando." },
      { title: "Sin conexión", body: "Para avisar hay que dejar el lugar del incidente e ir hasta la central." },
    ],
    rejected: {
      title: "La primera solución no avanzó",
      paragraphs: [
        "La consultora decidió ir por las planillas digitales. La app se desarrolló y se presentó a YPF, pero no avanzó: no resolvía el problema real, los incidentes.",
        "El incidente quedaba reducido a una respuesta más del formulario, que alguien iba a ver recién al sincronizar.",
      ],
      caption: "Versión de planillas digitales",
      screens: [{ id: "planillaOpciones", label: "Con opciones" }, { id: "planillaSiNo", label: "Sí o no" }] as { id: DutyScreenId; label: string }[],
    },
  },
  marquee: ["Pedí ayuda", "Mostrá qué pasa", "Resolvelo", "Seguí tu rutina"],
  process: {
    label: "03 — Proceso",
    steps: [
      { eyebrow: "PASO 1", title: "Volver a empezar desde el incidente", tag: "Definición", body: "Retomé el proyecto por mi cuenta. Dejé de preguntarme cómo completar una planilla con la voz y pasé a otra pregunta.", question: "¿Cómo resuelve el incidente sin irse del lugar?" },
      { eyebrow: "PASO 2", title: "Primero la spec, después la pantalla", tag: "Spec-Driven Development", body: "Escribí requisitos y criterios de aceptación, y contrasté cada pantalla con ellos. Así encontré problemas en mi propio diseño antes de seguir." },
      { eyebrow: "PASO 3", title: "Un MVP y un plan de mejoras", tag: "Alcance", body: "La ayuda de un experto necesita señal, y en el campo no hay. Por eso el MVP es un piloto en un área de la planta con cobertura instalada. Si funciona ahí, hay un motivo para llevar señal al resto." },
    ],
    ai: {
      step: { eyebrow: "PASO 4", title: "La IA aceleró. El criterio lo puse yo", tag: "IA en el proceso", body: "Hice el rediseño con Claude. Me ayudó a ir más rápido, y también se equivocó. Ahí es donde más importó haber hablado con los operarios." },
      columns: [
        { title: "Qué hizo la IA", items: ["Redactar conmigo la spec y los criterios", "Contrastar cada pantalla con la spec", "Armar pantallas y prototipo en Figma", "Medir el contraste de todos los textos"] },
        { title: "Qué hice yo", items: ["Las entrevistas con los operarios", "Definir cuál era el problema", "Decidir qué entraba en el MVP", "Revisar, corregir y aprobar cada paso"] },
      ],
      fixLabel: "Dónde la corregí",
      fixTitle: "La IA dejaba al experto para una segunda etapa, porque en el campo no hay señal.",
      fixBody: "Pero el dolor era la falta de información, y sin experto no se resolvía. Lo puse en el centro del MVP, y de ahí salió el piloto en un área con cobertura.",
    },
    auditTitle: "LO QUE MOSTRÓ LA SPEC",
    auditHeaders: ["Qué fallaba", "Cómo quedó"],
    audit: [
      { before: "La pantalla decía «guardado» antes de grabar", after: "Primero avisa que nadie lo sabe. «Guardado» aparece después" },
      { before: "«Sin señal» se veía como un error", after: "En el campo es lo normal, y así se muestra" },
      { before: "La ayuda siempre hablaba de una rutina en pausa", after: "Hay un camino propio para pedir ayuda desde el menú" },
      { before: "Faltaba diseñar qué ve quien recibe el reporte", after: "El turno siguiente lo ve antes de empezar" },
    ],
    scope: [
      { title: "MVP", items: ["Pedir ayuda por voz en cualquier paso", "Videollamada: el experto ve, habla y marca en la imagen", "Volver al mismo paso de la rutina", "Si nadie atiende o no hay señal, grabar un reporte", "Que lo vean el turno siguiente y el jefe"] },
      { title: "Plan de mejoras", items: ["Señal en más áreas de la planta", "Guía sin conexión para incidentes frecuentes", "Más rutinas por voz"] },
    ],
  },
  solution: {
    label: "04 — Solución",
    title: "Resolverlo ahí mismo, con alguien que sabe",
    paragraph: "El operario dice «ayuda», el experto ve lo que él ve y le marca qué hacer. Cuando terminan, la rutina sigue en el mismo paso.",
    flow: [
      { id: "rutina", title: "Pide ayuda", body: "Con una palabra, sin soltar lo que está haciendo." },
      { id: "llamando", title: "Espera tranquilo", body: "Sabe que la rutina quedó en pausa y no se pierde." },
      { id: "llamada", title: "Lo resuelven juntos", body: "El experto ve la escena y marca la pieza exacta." },
      { id: "volver", title: "Sigue con lo suyo", body: "Vuelve al mismo paso, con todo guardado." },
    ] as { id: DutyScreenId; title: string; body: string }[],
    prototype: {
      eyebrow: "PROTOTIPO INTERACTIVO",
      title: "Probalo vos: elegí qué pasa en la planta",
      hint: "Tocá los comandos como si los dijeras en voz alta.",
    },
    decisions: [
      { title: "Un plan B que no miente", compare: false, body: "Sin señal, el operario graba un reporte con su voz y una foto. La pantalla dice «Todavía no lo recibió nadie». Es incómodo, pero creer que alguien ya está en camino es peor.", screens: [{ id: "sinSenal", label: "Avisa" }, { id: "guardado", label: "Guarda" }] as { id: DutyScreenId; label: string }[] },
      { title: "Pensado para leer afuera", compare: true, body: "Todos los textos superan un contraste de 7:1. Armé un modo día y otro noche, y saqué el blanco puro porque encandila tan cerca del ojo. Falta probarlo con el lente, al sol.", screens: [{ id: "sinSenal", label: "Noche" }, { id: "sinSenalDia", label: "Día" }] as { id: DutyScreenId; label: string }[] },
      { title: "El incidente no termina en quien lo vio", compare: false, body: "El turno siguiente ve los reportes antes de su primera rutina. Al final del día, el jefe recibe un resumen con los pendientes primero.", screens: [{ id: "turno", label: "Turno siguiente" }, { id: "resumen", label: "Jefe" }] as { id: DutyScreenId; label: string }[] },
    ],
  },
  results: {
    label: "05 — Estado",
    title: "Lo que todavía tengo que comprobar",
    paragraph: "Es una propuesta en media fidelidad. Tiene prototipo y guion de prueba, pero todavía no la probé con operarios. No tengo métricas para mostrar, y prefiero decirlo.",
    questionLabel: "La pregunta que decide si avanzo",
    question: "¿El operario resuelve el incidente sin ir hasta la central?",
    checks: [
      { title: "¿Pide ayuda sin que nadie le explique?", body: "Si duda con el comando, cambio la palabra o dónde aparece." },
      { title: "¿Entiende qué le marca el experto?", body: "Si mira la pieza equivocada, la marca no alcanza." },
      { title: "¿Sabe cuándo nadie recibió su aviso?", body: "Si una sola persona cree que ya avisó, corrijo la pantalla antes de seguir." },
    ],
    behance: { label: "Ver caso en Behance ↗", href: "https://www.behance.net/gallery/260386927/Duty-Product-Design-con-IA-Lentes-inteligentes" },
    eyebrow: "Aprendizaje",
    learningTitle: "Resolver bien el pedido no alcanza si el pedido no es el problema",
    learning: "Las entrevistas ya mostraban dónde estaba el dolor. Hoy llevaría ese hallazgo a la mesa antes, y con más fuerza: como el motivo para cambiar el alcance.",
  },
};
