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
    cta: { label: "Probar el prototipo", href: "#prototipo" },
    meta: [
      { label: "Cliente", value: "YPF, vía consultora" },
      { label: "Rol", value: "Product Designer" },
      { label: "Período", value: "2023, 1 año. Rediseño en 2026" },
      { label: "Dispositivo", value: "Lente H1, por voz" },
      { label: "Herramientas", value: "Figma y Claude" },
    ],
  },
  context: {
    label: "01 — Contexto",
    title: "Me pidieron digitalizar una planilla",
    paragraphs: [
      "Los operarios de planta completan planillas en cada rutina. Trabajé de forma independiente para una consultora, y el pedido era pasarlas a un lente inteligente.",
      "La consultora decidió ir por las planillas digitales. La app se desarrolló y se presentó a YPF, pero no avanzó.",
    ],
    bigCard: { title: "5 operarios", body: "entrevistados antes de diseñar" },
    cards: [
      { title: "Solo la voz", body: "para manejar el lente, con las manos ocupadas" },
      { title: "1 lugar", body: "con internet en la planta: la central" },
    ],
    rejected: {
      title: "Por qué no avanzó",
      body: "No resolvía el problema real. Un incidente quedaba reducido a una respuesta más del formulario, que alguien iba a ver recién al sincronizar.",
      caption: "La primera solución: planillas digitales en el lente.",
      screens: [{ id: "planillaOpciones", label: "Con opciones" }, { id: "planillaSiNo", label: "Sí o no" }] as { id: DutyScreenId; label: string }[],
    },
  },
  problem: {
    label: "02 — Problema",
    title: "Está solo, y la señal está lejos",
    image: "/images/duty/operario.svg",
    alt: "Ilustración geométrica de un operario con casco y lente inteligente. A su lado, una válvula pierde agua. Una línea intenta llegar hasta la central, donde está la señal, y se corta antes",
    finding: "Le falta información para resolver un incidente, y por eso busca a un experto.",
    attribution: "Hallazgo principal · Síntesis de 5 entrevistas",
    question: "¿Cómo resuelve el incidente sin irse del lugar?",
    cards: [
      { title: "Sin información", body: "Tiene el problema adelante, pero no siempre sabe qué hacer con él." },
      { title: "Sin experto a mano", body: "Quien sabe está en otro lado y no ve lo que está pasando." },
      { title: "Sin conexión", body: "Para avisar tiene que dejar el lugar del incidente e ir hasta la central." },
    ],
  },
  marquee: ["Pedí ayuda", "Mostrá qué pasa", "Resolvelo", "Seguí tu rutina"],
  process: {
    label: "03 — Proceso",
    title: "De la planilla al incidente",
    lead: "Retomé el proyecto por mi cuenta, desde lo que habían mostrado las entrevistas.",
    interviews: { title: "Escuchar a los operarios", tag: "Entrevistas", body: "La planilla molestaba, pero no era lo que más les dolía. El dolor más fuerte eran los incidentes." },
    flow: {
      title: "Volver a empezar desde el incidente",
      tag: "Flujo",
      body: "Dejé de preguntarme cómo completar una planilla con la voz, y miré qué hace el operario cuando algo falla.",
      rows: [
        { label: "Antes", steps: [
          { title: "Incidente", body: "Le falta información" },
          { title: "Deja el lugar", body: "Va hasta la central" },
          { title: "Avisa", body: "Desde el único punto con internet" },
          { title: "Busca un experto", body: "Que no ve lo que pasa" },
        ] },
        { label: "Con Duty", steps: [
          { title: "Incidente", body: "Le falta información" },
          { title: "Dice «ayuda»", body: "Sin irse del lugar" },
          { title: "Lo resuelven juntos", body: "El experto ve y marca", highlight: true },
          { title: "Sigue la rutina", body: "En el mismo paso" },
        ] },
      ] as { label: string; steps: { title: string; body: string; highlight?: boolean }[] }[],
    },
    spec: { title: "Primero la spec, después la pantalla", tag: "Spec-Driven Development", body: "Escribí requisitos y criterios de aceptación, y contrasté cada pantalla con ellos. Así encontré problemas en mi propio diseño antes de seguir." },
    auditTitle: "Lo que mostró la spec",
    auditHeaders: ["Qué fallaba", "Cómo quedó"],
    audit: [
      { before: "La pantalla decía «guardado» antes de grabar", after: "Primero avisa que nadie lo sabe. «Guardado» aparece después" },
      { before: "«Sin señal» se veía como un error", after: "En el campo es lo normal, y así se muestra" },
      { before: "La ayuda siempre hablaba de una rutina en pausa", after: "Hay un camino propio para pedir ayuda desde el menú" },
      { before: "Faltaba diseñar qué ve quien recibe el reporte", after: "El turno siguiente lo ve antes de empezar" },
    ],
    mvp: { title: "Un MVP y un plan de mejoras", tag: "Alcance", body: "Separé lo que hace falta para resolver un incidente de lo que puede venir después." },
    scope: [
      { title: "MVP", items: ["Pedir ayuda por voz en cualquier paso", "Videollamada: el experto ve, habla y marca en la imagen", "Volver al mismo paso de la rutina", "Si nadie atiende o no hay señal, grabar un reporte", "Que lo vean el turno siguiente y el jefe"] },
      { title: "Plan de mejoras", items: ["Señal en más áreas de la planta", "Guía sin conexión para incidentes frecuentes", "Más rutinas por voz"] },
    ],
    ai: { title: "La IA aceleró. El criterio lo puse yo", tag: "IA en el proceso", body: "Hice el rediseño con Claude. Me ayudó a ir más rápido, y también se equivocó. La corrección más importante es la decisión\u00a01." },
    aiColumns: [
      { title: "Qué hizo la IA", items: ["Redactar conmigo la spec y los criterios", "Contrastar cada pantalla con la spec", "Armar pantallas y prototipo en Figma", "Medir el contraste de todos los textos"] },
      { title: "Qué hice yo", items: ["Las entrevistas con los operarios", "Definir cuál era el problema", "Decidir qué entraba en el MVP", "Revisar, corregir y aprobar cada paso"] },
    ],
  },
  solution: {
    label: "04 — Solución",
    title: "Resolverlo ahí mismo, con alguien que sabe",
    paragraph: "El operario dice «ayuda», el experto ve lo que él ve y le marca qué hacer. Cuando terminan, la rutina sigue en el mismo paso.",
    indexTitle: "Cuatro decisiones de producto",
    prototype: {
      eyebrow: "Prototipo interactivo",
      title: "Probalo vos: elegí qué pasa en la planta",
      hint: "Tocá los comandos como si los dijeras en voz alta.",
    },
    decisionsLabel: "Decisiones de producto",
    decisionsTitle: "Qué decidí, por qué y qué resigné",
    decisions: [
      {
        title: "El experto, en el centro del MVP", compare: false,
        problem: "La IA dejaba al experto para una segunda etapa, porque en el campo no hay señal. Pero sin experto, el incidente no se resolvía.",
        choice: "Ponerlo en el centro del MVP y empezar con un piloto en un área de la planta con cobertura instalada.",
        tradeoff: "Llegar a toda la planta desde el inicio. Si el piloto funciona, hay un motivo para llevar señal al resto.",
        screens: [{ id: "llamada", label: "El experto ve y marca" }, { id: "volver", label: "Vuelve a la rutina" }],
      },
      {
        title: "Un plan B que no miente", compare: false,
        problem: "Sin señal nadie recibe el aviso, y creer que alguien ya está en camino es peor que saber que no.",
        choice: "Que el operario grabe un reporte con su voz y una foto. La pantalla dice «Todavía no lo recibió nadie».",
        tradeoff: "Un mensaje más cómodo de leer.",
        screens: [{ id: "sinSenal", label: "Avisa" }, { id: "guardado", label: "Guarda" }],
      },
      {
        title: "Pensado para leer afuera", compare: true,
        problem: "La pantalla está muy cerca del ojo y se tiene que leer afuera.",
        choice: "Un modo día y otro noche, con todos los textos por encima de un contraste de 7:1.",
        tradeoff: "El blanco puro, porque encandila. Falta probarlo con el lente, al sol.",
        screens: [{ id: "sinSenal", label: "Noche" }, { id: "sinSenalDia", label: "Día" }],
      },
      {
        title: "El incidente no termina en quien lo vio", compare: false,
        problem: "Había diseñado cómo enviar un reporte, pero no qué ve quien lo recibe.",
        choice: "El turno siguiente ve los reportes antes de su primera rutina. Al final del día, el jefe recibe un resumen con los pendientes primero.",
        screens: [{ id: "turno", label: "Turno siguiente" }, { id: "resumen", label: "Jefe" }],
      },
    ] as { title: string; compare: boolean; problem: string; choice: string; tradeoff?: string; screens: { id: DutyScreenId; label: string }[] }[],
  },
  results: {
    label: "05 — Estado",
    title: "Lo que todavía tengo que comprobar",
    paragraph: "Es una propuesta en media fidelidad. Tiene prototipo y guion de prueba, pero todavía no la probé con operarios. No tengo métricas para mostrar, y prefiero decirlo.",
    questionLabel: "La pregunta que decide si avanzo",
    question: "¿El operario resuelve el incidente sin ir hasta la central?",
    checksHeaders: ["Qué voy a mirar", "Señal de que falla", "Qué cambiaría"],
    checks: [
      ["¿Pide ayuda sin que nadie le explique?", "Duda con el comando", "La palabra, o dónde aparece"],
      ["¿Entiende qué le marca el experto?", "Mira la pieza equivocada", "La marca sobre la imagen"],
      ["¿Sabe cuándo nadie recibió su aviso?", "Una sola persona cree que ya avisó", "La pantalla, antes de seguir"],
    ],
    behance: { label: "Ver caso en Behance ↗", href: "https://www.behance.net/gallery/260386927/Duty-Product-Design-con-IA-Lentes-inteligentes" },
    eyebrow: "Aprendizaje",
    learningTitle: "Resolver bien el pedido no alcanza si el pedido no es el problema",
    learning: "Las entrevistas ya mostraban dónde estaba el dolor. Hoy llevaría ese hallazgo a la mesa antes, y con más fuerza: como el motivo para cambiar el alcance.",
  },
};
