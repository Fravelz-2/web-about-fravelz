// Información personal real de Fravelz
// Basado en notas personales de ~/Documentos/personal/Notas-Personales-Markdown

export interface PersonalInfo {
  name: string;
  alias: string;
  birthDate: string;
  age: number;
  location: string;
  currentPhase: number;
  totalPhases: number;

  bio: {
    short: string;
    long: string;
    quote: string;
  };

  contact: {
    email: string;
    youtube: string;
    github: string;
  };

  currentFocus: {
    title: string;
    description: string;
    goal: string;
    timeline: string;
  };
}

export const personalInfo: PersonalInfo = {
  name: 'Francisco Vélez',
  alias: 'Fravelz',
  birthDate: '2008-05-19',
  age: 18,
  location: 'Bogotá, Colombia',
  currentPhase: 1,
  totalPhases: 9,

  bio: {
    short: '18 años. Creador. Planificador. Constructor de futuros.',
    long: `Tengo 18 años y estoy construyendo una vida que valga la pena contar. 
    
No soy solo un programador. Creo contenido sin mostrar mi cara en YouTube, construyo mundos en Minecraft, animo en Blender, diseño en Krita y produzco música. Programar es una herramienta que me permite crear lo que imagino, no mi identidad.

Vivo con un plan de vida dividido en 9 fases, desde conseguir independencia hasta aspiraciones de liderazgo global. Suena ambicioso, suena loco. Pero es mi plan y lo voy a intentar.

Ahora mismo estoy en la Fase 1: conseguir un lugar cómodo de arriendo y construir un canal de YouTube que me permita vivir de crear contenido. Sin mostrar la cara. Con oficio visual.`,
    quote:
      'Fravelz quiere que el mundo lo nombre leyenda. Nadie se gira. Al final alguien lo mira, y él deja de posar.',
  },

  contact: {
    email: 'fravelz@proton.me',
    youtube: '@fravelz-games',
    github: 'FraVelz',
  },

  currentFocus: {
    title: 'Fase 1: Estabilidad e Independencia',
    description: 'Conseguir un lugar cómodo de arriendo y el ingreso para sostenerlo.',
    goal: 'Ingreso estable ≥4-5.5M COP/mes · Lugar de arriendo 2-3M COP/mes',
    timeline: '2026-2027 · 18-19 años',
  },
};

// Estadísticas personales (diferentes a las técnicas)
export const personalStats = [
  {
    label: 'Edad',
    value: '18',
    suffix: 'años',
    icon: 'lucide:cake',
  },
  {
    label: 'Fase Actual',
    value: '1',
    suffix: 'de 9',
    icon: 'lucide:target',
  },
  {
    label: 'Años de Plan',
    value: '20',
    suffix: 'años',
    icon: 'lucide:calendar',
  },
  {
    label: 'Proyectos Activos',
    value: '5',
    suffix: '',
    icon: 'lucide:rocket',
  },
  {
    label: 'Horas de Estudio',
    value: '1000',
    suffix: '+',
    icon: 'lucide:book-open',
  },
  {
    label: 'Construcciones Minecraft',
    value: '5',
    suffix: 'épicas',
    icon: 'lucide:gamepad-2',
  },
];

// Valores y principios
export const values = [
  {
    id: 'honestidad',
    title: 'Honestidad Brutal',
    description:
      'Digo lo que pienso, sin poses ni falsas humildades. La verdad es más valiosa que la aprobación.',
    icon: 'lucide:gem',
  },
  {
    id: 'planificacion',
    title: 'Planificación Obsesiva',
    description:
      '20 años de plan detallado. No espero que las cosas pasen, las construyo paso a paso.',
    icon: 'lucide:map',
  },
  {
    id: 'accion',
    title: 'Acción > Palabras',
    description:
      'No hablo de lo que voy a hacer. Construyo, publico, itero. Los hechos hablan por sí solos.',
    icon: 'lucide:zap',
  },
  {
    id: 'aprendizaje',
    title: 'Aprendizaje Constante',
    description:
      'Cada día aprendo algo nuevo. Programación, Blender, música, historia. El conocimiento es poder.',
    icon: 'lucide:brain',
  },
  {
    id: 'independencia',
    title: 'Independencia Real',
    description:
      'No depender de nadie. Generar mi propio ingreso, tomar mis propias decisiones, construir mi futuro.',
    icon: 'lucide:bird',
  },
  {
    id: 'vision',
    title: 'Visión a Largo Plazo',
    description:
      'Pienso en décadas, no en meses. Las decisiones de hoy construyen la vida de mañana.',
    icon: 'lucide:telescope',
  },
];

// Logros y milestones actuales
export const achievements = [
  {
    id: 'age18',
    year: '2026',
    title: '18 años y un plan de 20 años',
    description: 'Mayoría de edad con las 9 fases de vida mapeadas hasta 2046+',
    icon: 'lucide:target',
    status: 'completed',
  },
  {
    id: 'youtube-start',
    year: '2026',
    title: 'Canal YouTube @fravelz-games',
    description: 'Inicio del canal faceless con primeros shorts publicados',
    icon: 'lucide:video',
    status: 'in-progress',
  },
  {
    id: 'fravelz-world',
    year: '2024-2026',
    title: 'Fravelz World en Minecraft',
    description: '5+ construcciones épicas: Ciudadela, Wayne Manor, Nether Fort, Hub',
    icon: 'lucide:castle',
    status: 'completed',
  },
  {
    id: 'blender-skills',
    year: '2026',
    title: 'Motion Graphics en Blender',
    description: 'Logo sting Fravelz Games y animaciones para el canal',
    icon: 'lucide:palette',
    status: 'in-progress',
  },
  {
    id: 'web-personal',
    year: '2026',
    title: 'Web Personal con TanStack',
    description: 'Esta web. Mi historia contada sin poses ni mentiras.',
    icon: 'lucide:globe',
    status: 'in-progress',
  },
  {
    id: 'fase1-start',
    year: 'Nov 2026',
    title: 'Inicio de la Fase 1',
    description: 'Meta: lugar de arriendo e ingreso estable ≥4-5.5M COP/mes',
    icon: 'lucide:rocket',
    status: 'in-progress',
  },
];

// Lo que estoy aprendiendo AHORA
export const currentLearning = [
  {
    skill: 'Blender (Motion Graphics)',
    level: 65,
    description: 'Logo sting, animaciones 2D/3D para Fravelz Games',
    priority: 'high',
  },
  {
    skill: 'Edición de Video (CapCut)',
    level: 70,
    description: 'Shorts verticales 9:16, cortes rápidos, subtítulos',
    priority: 'high',
  },
  {
    skill: 'Krita (Dibujo 2D)',
    level: 40,
    description: 'Para la película de Minecraft y assets del canal',
    priority: 'medium',
  },
  {
    skill: 'LMMS (Producción Musical)',
    level: 50,
    description: 'Beats originales para videos',
    priority: 'medium',
  },
  {
    skill: 'React + TypeScript',
    level: 75,
    description: 'Para crear herramientas que necesito',
    priority: 'low',
  },
  {
    skill: 'Mecanografía',
    level: 80,
    description: 'Velocidad y precisión en español e inglés',
    priority: 'medium',
  },
];
