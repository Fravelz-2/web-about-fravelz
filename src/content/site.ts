export type MakerChapter = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  details: string[];
  highlight?: string;
};

export const maker = {
  id: "proyectos",
  title: "Proyectos",
  lead: "Después de la memoria, lo que construyo: sistemas personales, hackathons, creación y visiones que aún respiran.",
  chapters: [
    {
      id: "jarvis",
      tag: "Ecosistema personal",
      title: "Jarvis",
      summary:
        "Un asistente personal que vive en mi escritorio Linux: memoria en Markdown, herramientas locales, voz, HUD y un puente con el teléfono.",
      details: [
        "GUI con Qt/PySide6 pensada para Wayland — no un chatbot genérico, sino un compañero de escritorio.",
        "Memoria persistente, tools del sistema y Cursor SDK local para actuar en mi máquina.",
        "fravelz-jarvis-alarm: recordatorios que llegan al Android por ADB y suenan como alarma real.",
        "Companion móvil en progreso: la voz y la presencia de Jarvis también fuera del PC.",
      ],
      highlight:
        "No es un producto de moda. Es infraestructura íntima para mi día a día.",
    },
    {
      id: "cubepath",
      tag: "Hackathon · CubePath",
      title: "CaseShell",
      summary:
        "Un puzzle narrativo tipo terminal para el hackathon midudev / CubePath 2026: historia, infraestructura y la emoción de construir bajo presión.",
      details: [
        "Juego con estética de sistema operativo y capas de misterio.",
        "Experiencia de deploy e infra en el ecosistema CubePath.",
        "Aprendizaje acelerado: narrativa + ingeniería en un solo sprint.",
      ],
      highlight: "La presión del reloj también enseña quién eres cuando creas.",
    },
    {
      id: "sway",
      tag: "Entorno vivo",
      title: "Mi propio entorno",
      summary:
        "Config-Sway, Wayland automation y herramientas de escritorio: trato a Arch Linux como un atelier personal.",
      details: [
        "Dotfiles de Sway, Waybar y Rofi — estética y productividad al mismo tiempo.",
        "wayland-automation: macros con ydotool para repetir lo tedioso sin perder el flujo.",
        "Pequeñas apps PySide (como una calculadora flotante) que viven en mi compositor.",
      ],
      highlight: "Si paso horas aquí, el entorno tiene que sentirse mío.",
    },
    {
      id: "video",
      tag: "Creator · ingeniería",
      title: "Video Studio y canales",
      summary:
        "Un puente entre crear contenido y automatizar lo pesado: edición, workers y la práctica constante de contar historias en pantalla.",
      details: [
        "WEB-Video-Studio: flujo CapCut-like con workers FFmpeg e ideas de IA.",
        "Canales y marcas en exploración: Maestros del Fútbol, Fravelz Games, presencia en TikTok.",
        "Aprender a editar es otra forma de diseñar atención — y de respetar al que mira.",
      ],
      highlight: "La cámara también es una herramienta de honestidad.",
    },
    {
      id: "visiones",
      tag: "Visiones a largo plazo",
      title: "Ideas que aún respiran",
      summary:
        "Proyectos y sueños que no siempre están “en producción”, pero sí en mi mapa de sentido.",
      details: [
        "Ayudando-Ando: una visión social de acompañar a personas hacia capacitación y reintegración — bienestar concreto, no teoría.",
        "Vida RPG: gamificar la mejora personal sin trivializar el esfuerzo real.",
        "ICFES Master y otras piezas educativas: el aprendizaje como puerta, no como filtro.",
      ],
      highlight: "Algunas ideas maduran en silencio. No por eso pesan menos.",
    },
  ] satisfies MakerChapter[],
} as const;

export const learnings = {
  id: "aprendizajes",
  title: "Aprendizajes",
  lead: "Lo que el camino me ha enseñado — sin romanticizar el sacrificio, con gratitud por la constancia.",
  items: [
    {
      year: "≈2017",
      title: "La primera máquina",
      body: "Una PC a los 9 años. El entretenimiento se volvió puerta: si algo se puede ver, también se puede construir.",
    },
    {
      year: "Geekipedia",
      title: "El primer mapa",
      body: "Raptor, Java, Python. Interfaces. Descubrí que el código es un oficio emocional: frustración, asombro, repetición.",
    },
    {
      year: "Exploración",
      title: "Más allá de un solo camino",
      body: "Datos, IA, seguridad, escritorio, web. Perdí un GitHub; gané disciplina. Ampliar el mapa no diluye el foco: lo alimenta.",
    },
    {
      year: "2024+",
      title: "Elegir el ritmo propio",
      body: "Dejar el colegio en décimo fue una decisión difícil. Estudiar solo exige estructura. Validar el bachillerato vía ICFES sigue en el horizonte.",
    },
    {
      year: "Hoy",
      title: "Persona antes que etiqueta",
      body: "Jarvis, Linux, video, ideas sociales. El oficio técnico es una herramienta; la persona que lo sostiene es el proyecto más largo.",
    },
  ],
} as const;

export const plans = {
  id: "planes",
  title: "Ideas y planes",
  lead: "Un mapa de intenciones — vivo, imperfecto, honesto.",
  items: [
    {
      title: "Seguir humanizando Jarvis",
      body: "Más memoria útil, mejor voz, presencia móvil estable. Que el asistente sienta menos “demo” y más compañero.",
    },
    {
      title: "Crear con impacto humano",
      body: "Empujar visiones como Ayudando-Ando y herramientas educativas cuando maduren — siempre desde el bienestar de las personas.",
    },
    {
      title: "Cuerpo y mente",
      body: "Calistenia, mecanografía, idiomas, piano en el horizonte. La prosperidad también es energía y atención.",
    },
    {
      title: "Oficio y horizonte",
      body: "Seguir creciendo como creador técnico hacia 2031, sin olvidar que el portafolio es solo una cara. Esta memoria es la otra.",
    },
  ],
} as const;

export const connect = {
  id: "conectar",
  title: "Conectar",
  lead: "Si algo de esta historia resuena, escríbeme. Si buscas la cara profesional — proyectos web, stack y certificaciones — está en el portafolio de código.",
  emailLabel: "Correo",
  githubLabel: "GitHub",
  portfolioLabel: "Portafolio profesional",
  portfolioHint: "fravelz.vercel.app — Fravelz como desarrollador (WEB-Fravelz)",
  closing: "Gracias por llegar hasta aquí. Cuídate.",
} as const;

export const hobbies = [
  {
    title: "Calistenia",
    body: "Entreno por salud, disciplina y energía — el cuerpo también es un proyecto.",
  },
  {
    title: "Arch Linux",
    body: "Personalizar el sistema: dotfiles, rendimiento y una estética que me representa.",
  },
  {
    title: "Mecanografía",
    body: "47–62 PPM. Velocidad y precisión como forma de respeto al propio tiempo.",
  },
  {
    title: "Crear en pantalla",
    body: "Interfaces, automatizaciones y video: experimentar hasta que se sienta vivo.",
  },
] as const;
