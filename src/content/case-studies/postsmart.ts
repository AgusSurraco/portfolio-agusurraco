export type CaseStudyCard = { title: string; body: string };
export type AuditRow = { screen: string; tag: "CLARO" | "MEJORABLE" | "REDUNDANTE"; description: string; diagnosis: string };
export type ProcessStep = { number: string; eyebrow: string; title: string; tag: string; body: string };
export type Stat = { value: string; label: string; detail: string };

export const postsmart = {
  slug: "postsmart",
  meta: {
    title: "PostSmart: rediseño UX/UI para cobros | Agustina Surraco",
    description: "Caso de estudio UX/UI: rediseño propio del flujo de cobro de PostSmart, la app de Posnet para comercios que cobran bajo presión.",
  },
  nav: {
    label: "Secciones del caso",
    items: [
      { id: "contexto", number: "01", label: "Contexto" },
      { id: "problema", number: "02", label: "Problema" },
      { id: "proceso", number: "03", label: "Proceso" },
      { id: "solucion", number: "04", label: "Solución" },
      { id: "resultado", number: "05", label: "Resultado" },
    ],
  },
  hero: {
    pill: "CASO DE ESTUDIO · FINTECH / POS",
    titleLine1: "Una sola confirmación,",
    titleLine2: "y a cobrar.",
    subtitle: "Rediseño propio del flujo de cobro de PostSmart, la app de Posnet para comercios que cobran bajo presión.",
    image: { src: "/images/postsmart/hero-pos.png", alt: "Terminal de cobro azul con la pantalla inicial rediseñada de PostSmart: acciones Cobrar, Consultas y Anular", width: 1061, height: 1377 },
    chips: [
      { value: "2 → 1", label: "confirmaciones por cobro" },
      { value: "1 pantalla", label: "para cargar todos los datos" },
    ],
    meta: [
      { label: "Rol", value: "Product Designer, de punta a punta" },
      { label: "Producto", value: "Posnet, rediseño propio" },
      { label: "Año", value: "2025" },
      { label: "Duración", value: "1 Mes" },
      { label: "Herramientas", value: "Claude - Figma Make - Illustrator - Photoshop" },
    ],
  },
  context: {
    label: "01 — Contexto",
    title: "El punto de partida",
    paragraphs: [
      "Trabajé para Posnet y conocí el producto por dentro. Aumentaban las consultas de soporte por errores de cobro y demoras en el mostrador: algo en la experiencia no estaba funcionando. Las mejoras no llegaron a implementarse, así que hice el rediseño por mi cuenta.",
      "Esa señal fue el punto de partida para investigar de fondo: el sistema no permitía cobrar rápido ni gestionar ventas y reportes con facilidad, generando errores y frustración, sobre todo en picos de demanda o sin experiencia digital previa.",
    ],
    bigCard: { title: "Comerciantes", body: "Perfil de usuario más afectado por la fricción de cobro" },
    cards: [
      { title: "Alta demanda", body: "Momento de mayor fricción en el mostrador" },
      { title: "Soporte", body: "Canal donde se detectó la señal inicial" },
    ] as CaseStudyCard[],
  },
  problem: {
    label: "02 — Problema",
    statement: "Comerciantes y emprendedores que operan bajo alta demanda o con baja familiaridad digital no logran cobrar rápido ni entender sus reportes de venta — lo que genera errores y frustración en el momento más crítico del negocio: el cobro.",
    quote: "Necesito cerrar el día con claridad: qué vendí, cuánto cobré y sin perder tiempo buscando opciones en la app.",
    attribution: "— Comerciante, entrevista de usuario",
    cards: [
      { title: "Cobro lento en momentos de alta demanda", body: "El proceso de cobro no estaba pensado para picos de demanda: cada paso extra se traducía en fricción real en el mostrador, con el cliente esperando." },
      { title: "Baja familiaridad digital", body: "La interfaz no consideraba usuarios con poca experiencia digital, un perfil frecuente entre comerciantes y emprendedores." },
      { title: "Reportes poco claros", body: "Acceder a reportes de ventas y cobros requería conocimientos técnicos que la mayoría de los usuarios no tenía." },
    ] as CaseStudyCard[],
    image: { src: "/images/postsmart/flujo-original.png", alt: "Flujo de cobro original: pantallas secuenciales de inicio, ingresar monto y cuotas, confirmar monto, confirmar número de tarjeta y autorización", width: 1920, height: 1220 },
  },
  marquee: ["Una sola carga", "Una confirmación", "Menos errores", "Más claridad"],
  process: {
    label: "03 — Proceso",
    steps: [
      { number: "01", eyebrow: "PASO 1", title: "Empatizar y definir", tag: "Investigación", body: "Entrevistas con comerciantes y emprendedores para mapear sus motivaciones, preocupaciones, objetivos y contexto de uso — la base para sintetizar el problema en preguntas concretas de diseño (HMW)." },
      { number: "02", eyebrow: "PASO 2", title: "Idear y prototipar", tag: "Prototipado", body: "El mapeo del flujo original reveló hasta 6 pantallas secuenciales para completar un solo cobro — incluyendo un paso de \"confirmar monto\" redundante con el de ingreso, sin edición inline. Prototipé una versión que carga monto, tarjeta y cuotas en una sola pantalla, deja una única confirmación y reemplaza degradés y sombras por una interfaz plana de alto contraste." },
      { number: "03", eyebrow: "PASO 3", title: "Evaluar y planear la prueba", tag: "Evaluación", body: "Comparé el flujo rediseñado contra el original, pantalla por pantalla: qué confirmaciones se eliminan, dónde se corrige un dato y qué queda a la vista. El próximo paso es probarlo con comerciantes, y así lo mediría." },
    ] as ProcessStep[],
    images: [
      { src: "/images/postsmart/proceso-1.png", alt: "Referencia analizada: lector de tarjetas Mercado Pago Point", width: 466, height: 350, title: "Mercado Pago Point", body: "Ordena el cobro en una secuencia simple: monto, medio de pago y tarjeta. Las cuotas aparecen solo si se paga con crédito. Refuerza la idea de pedir cada dato una sola vez." },
      { src: "/images/postsmart/proceso-2.png", alt: "Referencia analizada: logo de Fiserv", width: 466, height: 350, title: "Fiserv", body: "En su cobro con QR, los datos de la venta se cargan en la terminal y la factura es opcional. Refuerza la idea de separar lo obligatorio de lo que puede esperar." },
    ],
    auditTitle: "AUDITORÍA DEL FLUJO ORIGINAL · COBRO",
    auditHeaders: ["Pantalla", "Tag", "Descripción", "Diagnóstico"],
    audit: [
      { screen: "Home", tag: "CLARO", description: "4 accesos secundarios alrededor de un botón central de cobro.", diagnosis: "— Jerarquía clara, pero estética con degradés y sombras, poco alineada a un uso rápido." },
      { screen: "Ingresar monto", tag: "MEJORABLE", description: "El teclado numérico integra el botón de confirmar (✓) en la misma grilla de dígitos.", diagnosis: "— Mezcla entrada y confirmación en un solo gesto, con riesgo de toque accidental." },
      { screen: "Confirmar monto", tag: "REDUNDANTE", description: "Pantalla completa que repite el monto y las cuotas ya ingresados.", diagnosis: "— Mismo dato, dos pantallas, sin edición inline: el paso más costoso del flujo." },
      { screen: "Confirmar tarjeta", tag: "REDUNDANTE", description: "Confirmación de los últimos 4 dígitos, separada del tap que ya validó la tarjeta.", diagnosis: "— Otra pantalla de más para un dato que el sistema ya conoce." },
    ] as AuditRow[],
    testCards: [
      { title: "Con quién", body: "5 comerciantes por ronda, siguiendo a Nielsen, incluidos perfiles con baja familiaridad digital." },
      { title: "Qué tareas", body: "Cobrar con tarjeta, corregir un monto, anular una operación y encontrar las ventas del día." },
      { title: "Qué mediría", body: "Tiempo por cobro, errores al cargar datos y tareas completadas sin ayuda, en los dos flujos." },
    ] as CaseStudyCard[],
  },
  solution: {
    label: "04 — Solución",
    title: "El rediseño, sobre la base del diagnóstico",
    paragraph: "El flujo original pedía confirmar dos veces datos que el comerciante ya había cargado. Los reuní en una sola carga y una sola confirmación, y llevé las ventas del día a la pantalla inicial.",
    list: [
      "Pantalla inicial con 3 acciones claras: Cobrar, Consultas y Anular",
      "Monto, tarjeta y cuotas en una sola pantalla, con validación al instante",
      "Una única confirmación, con todos los datos del cobro a la vista",
      "Ventas de hoy y última venta visibles sin entrar a un menú",
      "Anular con acceso propio, para corregir un error en el momento",
    ],
    story: {
      label: "El cobro rediseñado, en cuatro pasos",
      steps: [
        { verb: "Cargá", line: "Monto, tarjeta y cuotas en una sola pantalla.", image: "/images/postsmart/3d/paso-1.webp", alt: "Posnet azul en 3D: el monto, la tarjeta y las cuotas llegan a una sola pantalla" },
        { verb: "Acercá", line: "La tarjeta se apoya en el lector.", image: "/images/postsmart/3d/paso-2.webp", alt: "Tarjeta verde sobre el lector sin contacto del posnet" },
        { verb: "Confirmá", line: "Antes eran dos confirmaciones. Ahora es una.", image: "/images/postsmart/3d/paso-3.webp", alt: "Las dos pantallas de confirmación anteriores, a punto de unirse en el posnet" },
        { verb: "Cobrá", line: "Pago aprobado, y sale el ticket.", image: "/images/postsmart/3d/paso-4.webp", alt: "Posnet con la pantalla Pago aprobado y el ticket impreso" },
      ],
    },
    compare: {
      eyebrow: "Qué cambió en el cobro",
      headers: ["Antes", "Después"],
      rows: [
        { topic: "Confirmaciones", before: "2 pantallas: una para el monto y otra para la tarjeta", after: "1 pantalla, con monto, tarjeta y cuotas juntos" },
        { topic: "Corregir un dato", before: "Sin edición en la misma pantalla", after: "El dato sigue a la vista y se valida al cargarlo" },
        { topic: "Teclado", before: "Confirmar estaba entre los números", after: "Continuar está separado, abajo de todo" },
      ],
      screens: [
        { src: "/images/postsmart/despues-carga.webp", alt: "Pantalla Cobrar rediseñada: monto, número de tarjeta y cuotas en un solo lugar, con el botón Continuar abajo", caption: "Una sola carga" },
        { src: "/images/postsmart/despues-confirmacion-unica.webp", alt: "Pantalla Confirmá tu operación: monto total, tarjeta terminada en 1234, 1 pago y medio de pago Contactless", caption: "Una sola confirmación" },
      ],
    },
    image: { src: "/images/postsmart/solucion.png", alt: "Dos terminales con PostSmart rediseñado: pantalla de pago aprobado y pantalla inicial con Cobrar, Consultas, Anular y resumen de ventas", width: 1860, height: 1240 },
  },
  prototype: {
    label: "Probar el prototipo →",
    href: "https://www.figma.com/proto/c3gvGITRQODOc1gWkR73Sh/Terminales?node-id=22-395&starting-point-node-id=22%3A395&scaling=scale-down&content-scaling=fixed&hide-ui=1",
    caption: "Prototipo en Figma · Caso completo en Behance",
    behanceLabel: "Ver caso en Behance ↗",
    behanceHref: "https://www.behance.net/gallery/232266107/Rediseno-UXUI-para-punto-de-venta",
    eyebrow: "PROTOTIPO INTERACTIVO",
    title: "Probalo vos: cobrá, anulá o consultá una venta",
    hint: "Mirá el flujo de cobro o tocá Probar en vivo para navegarlo vos.",
    embedTitle: "Prototipo PostSmart",
    embedSrc: "https://embed.figma.com/proto/c3gvGITRQODOc1gWkR73Sh/Terminales?node-id=22-395&starting-point-node-id=22%3A395&scaling=contain&content-scaling=fixed&hide-ui=1&embed-host=share",
    loading: "Cargando prototipo…",
    video: "/videos/postsmart-flujo-cobro.mp4",
    poster: "/images/postsmart/pos-home.png",
    videoLabel: "Demo del flujo de cobro en PostSmart",
    liveButton: "Probar en vivo",
    demoButton: "Ver demo",
  },
  results: {
    label: "05 — Resultado",
    stats: [
      { value: "2 → 1", label: "Confirmaciones", detail: "por cada cobro, contra el flujo original" },
      { value: "1", label: "Pantalla de carga", detail: "para monto, tarjeta y cuotas" },
      { value: "3", label: "Acciones en el inicio", detail: "Cobrar, Consultas y Anular" },
      { value: "0", label: "Menús para ver ventas", detail: "las de hoy están en el inicio" },
    ] as Stat[],
    eyebrow: "Aprendizajes clave",
    title: "Simplificar no es sacar funciones, es ordenar prioridades",
    paragraph: "Mi mayor aprendizaje fue revisar qué sobra antes de agregar funciones: el flujo original pedía confirmar datos que el sistema ya tenía. Sacar esa repetición ordenó todo lo demás.",
    learnings: [
      { title: "Investigación con usuarios reales", body: "Entrevistas con comerciantes y emprendedores antes de definir el MVP." },
      { title: "Foco en accesibilidad digital", body: "Alto contraste, jerarquía clara y pocas opciones, pensando en usuarios con baja familiaridad digital." },
      { title: "Lo que mediría después", body: "Tiempo de cobro y errores, primero en pruebas con comerciantes y después en horas pico." },
    ] as CaseStudyCard[],
  },
};

export const caseStudies = { postsmart } as const;
export type CaseStudy = typeof postsmart;
