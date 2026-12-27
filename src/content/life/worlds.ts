// Mis Mundos - Los intereses reales de Fravelz
// NO es un portfolio técnico, son pasiones personales

export interface World {
  id: string;
  title: string;
  icon: string;
  description: string;
  details: string;
  projects?: string[];
  tools?: string[];
  color: string;
  relatedTo: string;
  stats?: {
    [key: string]: string | number;
  };
}

export const worlds: World[] = [
  {
    id: "minecraft",
    title: "Minecraft",
    icon: "lucide:gamepad-2",
    description: "Mi refugio creativo y laboratorio de ideas",
    details: `Fravelz World es mi espacio personal donde construyo sin límites. Desde la Ciudadela hasta Wayne Manor, cada construcción cuenta una historia. También estoy desarrollando una película de Minecraft que sirve como escuela para mi canal de YouTube.

Minecraft no es solo un juego para mí. Es donde aprendo arquitectura, diseño, planificación de proyectos grandes, y donde experimento con ideas visuales antes de llevarlas a otros medios.`,
    projects: [
      "Fravelz World - Mundo personal con 5+ construcciones",
      "Ciudadela - Hub principal con plaza central",
      "Wayne Manor - Mansión épica de 3 pisos inspirada en Batman",
      "Nether Fort - Fortaleza decorada en el Nether",
      "Arena con cofre - Desafío de supervivencia",
      "Pixel Mural - Arte en grande con bloques",
      "Película de Minecraft (en desarrollo) - Largometraje animado",
    ],
    tools: [
      "Minecraft Java 1.21",
      "Datapacks personalizados",
      "Functions",
      "Amulet Editor",
    ],
    color: "from-green-600 to-emerald-700",
    relatedTo: "Fase 1-2",
    stats: {
      hoursPlayed: "500+",
      builds: "5 épicas",
      worldSize: "~2GB",
    },
  },
  {
    id: "3d-animation",
    title: "Arte 3D y Animación",
    icon: "lucide:palette",
    description: "Blender para crear lo que imagino",
    details: `Blender es mi herramienta principal para motion graphics y animación 3D. Lo uso para crear el contenido visual de Fravelz Games: logo sting, B-roll, escenas. No es hobby, es el oficio visual del canal.

Empecé con tutoriales básicos y ahora puedo crear animaciones profesionales. Mi objetivo es que cada video tenga un look único que solo yo pueda hacer.`,
    tools: ["Blender 4.2", "Krita", "GIMP", "GSAP (web)"],
    projects: [
      "Logo Sting Fravelz Games - Animación de marca de 3 segundos",
      "Motion graphics para shorts - Transiciones y efectos",
      "B-roll 3D para videos - Elementos visuales de relleno",
      "Renders de conceptos - Visualización de ideas",
      "Experimentación con geometría - Prácticas de modelado",
    ],
    color: "from-orange-500 to-red-600",
    relatedTo: "Fase 1 (vehículo principal)",
    stats: {
      projects: "8+",
      hoursLearning: "150+",
      renders: "50+",
    },
  },
  {
    id: "music",
    title: "Música y Audio",
    icon: "lucide:music",
    description: "Producción musical con LMMS",
    details: `Creo beats y audio original. La música es parte de la identidad de mis proyectos. LMMS es mi DAW principal para producción.

No soy músico profesional, pero puedo crear lo que necesito para mis videos. Beats simples, loops, efectos de sonido. Todo original, todo mío.`,
    tools: ["LMMS", "Audacity", "FL Studio Mobile (ocasional)"],
    projects: [
      "Beats originales - 12+ pistas creadas",
      "Audio para videos - Efectos y fondos musicales",
      "Experimentación con síntesis - Aprendiendo sound design",
      "Loops para timelapses - Música ambiental",
    ],
    color: "from-purple-600 to-pink-700",
    relatedTo: "Fase 1-2",
    stats: {
      tracks: "12+",
      hours: "80+",
      bpm: "120-140",
    },
  },
  {
    id: "youtube",
    title: "YouTube sin Cara",
    icon: "lucide:video",
    description: "Fravelz Games - Contenido faceless con oficio visual",
    details: `Mi canal @fravelz-games es el vehículo de la Fase 1. Creo shorts verticales 9:16 con edición profesional, motion graphics y storytelling. Sin mostrar mi cara. El producto es el look + ritmo + historia, no yo en cámara.

La cara viene en la Fase 3 (2031-2032). Ahora el enfoque es construir oficio visual y audience sin depender de mi imagen personal.

Meta actual: 2-3 shorts por semana, monetización YPP, ingreso ≥4-5.5M COP/mes para sostener el lugar de arriendo.`,
    projects: [
      "Canal @fravelz-games - 3 suscriptores (iniciando)",
      "Shorts 9:16 faceless - Formato principal",
      "MinecraftDibujado - Primer short con marca (exportado, pendiente subir)",
      "Logo Sting - Endcard de 3 segundos para todos los videos",
      "Sistema de producción - Blender → CapCut → Export",
      "2-3 shorts por semana - Ritmo sostenible fase 1",
    ],
    tools: [
      "Blender",
      "CapCut",
      "Remotion",
      "OBS (futuro)",
      "DaVinci Resolve (explorando)",
    ],
    color: "from-red-600 to-rose-700",
    relatedTo: "Fase 1 (vehículo principal)",
    stats: {
      subscribers: "3",
      shortsPublished: "2",
      inProduction: "1",
      goalMonthly: "2-3",
    },
  },
  {
    id: "programming",
    title: "Programación",
    icon: "lucide:code-2",
    description: "Herramienta, no identidad",
    details: `Programo porque me permite crear lo que imagino. Frontend, web, automatización. No es mi carrera ni mi identidad principal. Es una habilidad más que uso cuando la necesito.

React, TypeScript, Python, herramientas modernas. Construyo lo que necesito: esta web, herramientas personales, automatizaciones. No busco trabajo como desarrollador. No hago freelance (por ahora). Es una herramienta en mi caja, no la única.`,
    tools: [
      "React 19",
      "TypeScript",
      "TanStack Router",
      "Python",
      "Vite",
      "Tailwind CSS",
      "GSAP",
    ],
    projects: [
      "Esta web (TanStack) - Mi historia personal",
      "Jarvis - Asistente personal en Python",
      "Fravelz Setup - Configuraciones de mi sistema",
      "Herramientas que necesito - Cuando no existe, lo creo",
      "Datapacks Minecraft - Functions y comandos",
    ],
    color: "from-blue-600 to-cyan-700",
    relatedTo: "Herramienta transversal (todas las fases)",
    stats: {
      languages: "5+",
      projects: "15+",
      yearsExperience: "3+",
    },
  },
  {
    id: "learning",
    title: "Aprendizaje Continuo",
    icon: "lucide:book-open",
    description: "Fase 2: Idiomas, mente, cuerpo",
    details: `El aprendizaje real empieza en la Fase 2 (2028-2030). Idiomas múltiples (ruso, coreano, chino, portugués, inglés a nivel nativo), mecanografía avanzada, conducta humana, decisiones y poder.

Historia mundial y geopolítica en la Fase 4 (2033-2036). No ahora, pero está planeado y documentado.

Ahora (Fase 1) el enfoque es el canal de YouTube y el ingreso. El resto espera su turno en el plan de 9 fases.`,
    projects: [
      "Idiomas múltiples (Fase 2) - Ruso, coreano, chino, portugués, inglés",
      "Mecanografía avanzada - 80 WPM actual, meta 120+ WPM",
      "Historia mundial (Fase 4) - Todos los países, sistemas, conflictos",
      "Conducta humana y poder (Fase 2) - Psicología, ética, sociología",
      "Geopolítica (Fase 4) - Para fases 5-9",
    ],
    tools: ["Por definir en cada fase", "Libros", "Cursos", "Práctica deliberada"],
    color: "from-indigo-600 to-purple-700",
    relatedTo: "Fase 2-4 (futuro cercano)",
    stats: {
      booksRead: "20+",
      studyHours: "1000+",
      languages: "1 (ES nativo)",
    },
  },
];

// Stats de los mundos (para visualización)
export const worldsStats = {
  minecraftBuilds: 5,
  blenderProjects: 8,
  musicTracks: 12,
  youtubeShorts: 3,
  codeProjects: 15,
  learningHours: 1000,
};
