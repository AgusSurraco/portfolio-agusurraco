export type CaseStudyCard = { title: string; body: string };
export type ProcessStep = { number: string; eyebrow: string; title: string; tag: string; body: string };
export type Stat = { value: string; label: string; detail: string };

export const postsmart = {
  slug: "postsmart",
  meta: {
    title: "PostSmart: diseño UX/UI para cobros | Agustina Surraco",
    description: "Caso de estudio UX/UI: propuesta propia de un flujo de cobro para comercios que trabajan bajo presión, con una sola confirmación.",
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
    subtitle: "Propuesta propia de una app de cobro para comercios que trabajan bajo presión.",
    image: { src: "/images/postsmart/hero-pos.png", alt: "Terminal de cobro azul con la pantalla inicial de PostSmart: acciones Cobrar, Consultas y Anular", width: 1061, height: 1377 },
    chips: [
      { value: "2 → 1", label: "confirmaciones por cobro" },
      { value: "1 pantalla", label: "para cargar todos los datos" },
    ],
    meta: [
      { label: "Rol", value: "Product Designer" },
      { label: "Tipo", value: "Proyecto propio" },
      { label: "Año", value: "2025" },
      { label: "Duración", value: "1 Mes" },
      { label: "Herramientas", value: "Claude - Figma Make - Illustrator - Photoshop" },
    ],
  },
  context: {
    label: "01 — Contexto",
    title: "El punto de partida",
    paragraphs: [
      "Trabajé en medios de pago y me quedó una pregunta: ¿por qué cobrar pide confirmar más de una vez lo que ya se cargó? Con el mostrador lleno, cada paso extra se nota.",
      "Este es un proyecto propio. No lo encargó ninguna empresa y no está en producción. Lo hice para explorar un cobro más corto y claro, también para quien tiene poca experiencia digital.",
    ],
    bigCard: { title: "Comerciantes", body: "Perfil de usuario más afectado por la fricción de cobro" },
    cards: [
      { title: "Alta demanda", body: "Momento de mayor fricción en el mostrador" },
      { title: "Poca experiencia digital", body: "Un perfil frecuente entre comerciantes" },
    ] as CaseStudyCard[],
  },
  problem: {
    label: "02 — Problema",
    statement: "Un comerciante con el local lleno, o con poca experiencia digital, necesita cobrar rápido y entender sus ventas. Si la app le pide confirmar dos veces lo mismo, aparecen los errores en el peor momento: el cobro.",
    quote: "Necesito cerrar el día con claridad: qué vendí, cuánto cobré y sin perder tiempo buscando opciones en la app.",
    attribution: "— Comerciante, entrevista de usuario",
    cards: [
      { title: "Cobro lento en momentos de alta demanda", body: "Cada paso extra es fricción en el mostrador, con el cliente esperando." },
      { title: "Baja familiaridad digital", body: "Una pantalla cargada confunde a quien no usa aplicaciones todos los días." },
      { title: "Reportes poco claros", body: "Saber cuánto se vendió en el día no debería pedir conocimientos técnicos." },
    ] as CaseStudyCard[],
  },
  marquee: ["Una sola carga", "Una confirmación", "Menos errores", "Más claridad"],
  process: {
    label: "03 — Proceso",
    steps: [
      { number: "01", eyebrow: "PASO 1", title: "Empatizar y definir", tag: "Investigación", body: "Entrevistas con comerciantes y emprendedores para mapear sus motivaciones, preocupaciones, objetivos y contexto de uso — la base para sintetizar el problema en preguntas concretas de diseño (HMW)." },
      { number: "02", eyebrow: "PASO 2", title: "Idear y prototipar", tag: "Prototipado", body: "Definí tres reglas y armé el prototipo a partir de ellas: monto, tarjeta y cuotas en una sola pantalla, una única confirmación y una interfaz plana de alto contraste." },
      { number: "03", eyebrow: "PASO 3", title: "Evaluar y planear la prueba", tag: "Evaluación", body: "Todavía no lo probé con usuarios. El próximo paso es compararlo con un cobro de dos confirmaciones, y así lo mediría." },
    ] as ProcessStep[],
    references: [
      { title: "Mercado Pago Point", body: "Ordena el cobro en una secuencia simple: monto, medio de pago y tarjeta. Las cuotas aparecen solo si se paga con crédito. Refuerza la idea de pedir cada dato una sola vez." },
      { title: "Fiserv", body: "En su cobro con QR, los datos de la venta se cargan en la terminal y la factura es opcional. Refuerza la idea de separar lo obligatorio de lo que puede esperar." },
    ] as CaseStudyCard[],
    rules: [
      { title: "Pedir cada dato una sola vez", body: "Monto, tarjeta y cuotas se cargan juntos y quedan a la vista." },
      { title: "Confirmar una sola vez", body: "Una pantalla final con todos los datos del cobro, antes de cobrar." },
      { title: "Separar cargar de confirmar", body: "Continuar va abajo de todo, lejos de los números, para evitar un toque accidental." },
    ] as CaseStudyCard[],
    testCards: [
      { title: "Con quién", body: "5 comerciantes por ronda, siguiendo a Nielsen, incluidos perfiles con baja familiaridad digital." },
      { title: "Qué tareas", body: "Cobrar con tarjeta, corregir un monto, anular una operación y encontrar las ventas del día." },
      { title: "Qué mediría", body: "Tiempo por cobro, errores al cargar datos y tareas completadas sin ayuda, con una y con dos confirmaciones." },
    ] as CaseStudyCard[],
  },
  solution: {
    label: "04 — Solución",
    title: "Una carga, una confirmación",
    paragraph: "Reuní todos los datos en una sola carga y una sola confirmación, y llevé las ventas del día a la pantalla inicial.",
    list: [
      "Pantalla inicial con 3 acciones claras: Cobrar, Consultas y Anular",
      "Monto, tarjeta y cuotas en una sola pantalla, con validación al instante",
      "Una única confirmación, con todos los datos del cobro a la vista",
      "Ventas de hoy y última venta visibles sin entrar a un menú",
      "Anular con acceso propio, para corregir un error en el momento",
    ],
    story: {
      label: "El cobro, en cuatro pasos",
      steps: [
        { verb: "Cargá", line: "Monto, tarjeta y cuotas en una sola pantalla.", image: "/images/postsmart/3d/paso-1.webp", alt: "Terminal azul en 3D: el monto, la tarjeta y las cuotas llegan a una sola pantalla" },
        { verb: "Acercá", line: "La tarjeta se apoya en el lector.", image: "/images/postsmart/3d/paso-2.webp", alt: "Tarjeta verde sobre el lector sin contacto de la terminal" },
        { verb: "Confirmá", line: "En lugar de dos confirmaciones, una.", image: "/images/postsmart/3d/paso-3.webp", alt: "Dos pantallas de confirmación, a punto de unirse en una sola en la terminal" },
        { verb: "Cobrá", line: "Pago aprobado, y sale el ticket.", image: "/images/postsmart/3d/paso-4.webp", alt: "Terminal con la pantalla Pago aprobado y el ticket impreso" },
      ],
    },
    compare: {
      eyebrow: "Qué cambia en el cobro",
      headers: ["Con dos confirmaciones", "Mi propuesta"],
      rows: [
        { topic: "Confirmaciones", before: "2 pantallas: una para el monto y otra para la tarjeta", after: "1 pantalla, con monto, tarjeta y cuotas juntos" },
        { topic: "Corregir un dato", before: "Hay que volver atrás para editarlo", after: "El dato sigue a la vista y se valida al cargarlo" },
      ],
      screens: [
        { src: "/images/postsmart/despues-carga.webp", alt: "Pantalla Cobrar: monto, número de tarjeta y cuotas en un solo lugar, con el botón Continuar abajo", caption: "Una sola carga" },
        { src: "/images/postsmart/despues-confirmacion-unica.webp", alt: "Pantalla Confirmá tu operación: monto total, tarjeta terminada en 1234, 1 pago y medio de pago Contactless", caption: "Una sola confirmación" },
      ],
    },
    image: { src: "/images/postsmart/solucion.png", alt: "Dos terminales con PostSmart: pantalla de pago aprobado y pantalla inicial con Cobrar, Consultas, Anular y resumen de ventas", width: 1860, height: 1240 },
  },
  prototype: {
    label: "Probar el prototipo →",
    href: "https://www.figma.com/proto/c3gvGITRQODOc1gWkR73Sh/Terminales?node-id=22-395&starting-point-node-id=22%3A395&scaling=scale-down&content-scaling=fixed&hide-ui=1",
    caption: "Prototipo en Figma",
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
      { value: "2 → 1", label: "Confirmaciones", detail: "por cada cobro" },
      { value: "1", label: "Pantalla de carga", detail: "para monto, tarjeta y cuotas" },
      { value: "3", label: "Acciones en el inicio", detail: "Cobrar, Consultas y Anular" },
      { value: "0", label: "Menús para ver ventas", detail: "las de hoy están en el inicio" },
    ] as Stat[],
    eyebrow: "Aprendizajes clave",
    title: "Simplificar no es sacar funciones, es ordenar prioridades",
    paragraph: "Mi mayor aprendizaje fue revisar qué sobra antes de agregar funciones: no hace falta confirmar dos veces un dato que el sistema ya tiene. Sacar esa repetición ordenó todo lo demás.",
    learnings: [
      { title: "Investigación con usuarios reales", body: "Entrevistas con comerciantes y emprendedores antes de definir el MVP." },
      { title: "Foco en accesibilidad digital", body: "Alto contraste, jerarquía clara y pocas opciones, pensando en usuarios con baja familiaridad digital." },
      { title: "Lo que mediría después", body: "Tiempo de cobro y errores, primero en pruebas con comerciantes y después en horas pico." },
    ] as CaseStudyCard[],
  },
};

export const caseStudies = { postsmart } as const;
export type CaseStudy = typeof postsmart;
