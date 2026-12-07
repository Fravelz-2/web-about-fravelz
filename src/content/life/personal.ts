import { maker } from '@/content/projects';
import { worlds } from '@/content/life/worlds';
import { lifePhases } from '@/content/life/phases';
import {
  FIRST_COMPUTER_AGE,
  getAge,
  getCurrentPhase,
  getPlanYears,
} from '@/lib/lifeNow';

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

/**
 * Datos que cambian con el tiempo (edad, fase actual, conteos): se calculan
 * al renderizar, no se escriben a mano.
 */
export function getPersonalInfo(now: Date = new Date()): PersonalInfo {
  const age = getAge(now);
  const phase = getCurrentPhase(now);
  const goal = phase.goal.charAt(0).toLowerCase() + phase.goal.slice(1);

  return {
    name: 'Francisco Vélez',
    alias: 'Fravelz',
    birthDate: '2008-05-19',
    age,
    location: 'Bogotá, Colombia',
    currentPhase: phase.id,
    totalPhases: lifePhases.length,

    bio: {
      short: `${age} años. Creador. Planificador. Constructor de futuros.`,
      long: `Tengo ${age} años y estoy construyendo una vida que valga la pena contar. 
    
No soy solo un programador. Creo contenido sin mostrar mi cara en YouTube, construyo mundos en Minecraft, animo en Blender, diseño en Krita y produzco música. Programar es una herramienta que me permite crear lo que imagino, no mi identidad.

Vivo con un plan de vida dividido en ${lifePhases.length} fases, desde conseguir independencia hasta aspiraciones de liderazgo global. Suena ambicioso, suena loco. Pero es mi plan y lo voy a intentar.

Ahora mismo estoy en la Fase ${phase.id} (${phase.name}): ${goal}.`,
      quote:
        'Fravelz quiere que el mundo lo nombre leyenda. Nadie se gira. Al final alguien lo mira, y él deja de posar.',
    },

    contact: {
      email: 'fravelz@proton.me',
      youtube: '@fravelz-games',
      github: 'FraVelz',
    },

    currentFocus: {
      title: `Fase ${phase.id}: ${phase.name}`,
      description: phase.description,
      goal: phase.goal,
      timeline: `${phase.years} · ${phase.age} años`,
    },
  };
}

// Estadísticas personales (diferentes a las técnicas)
export function getPersonalStats(now: Date = new Date()) {
  const age = getAge(now);
  const phase = getCurrentPhase(now);

  return [
    { label: 'Edad', value: String(age), suffix: 'años', icon: 'lucide:cake' },
    {
      label: 'Fase actual',
      value: String(phase.id),
      suffix: `de ${lifePhases.length}`,
      icon: 'lucide:target',
    },
    {
      label: 'Años de plan',
      value: String(getPlanYears()),
      suffix: 'años',
      icon: 'lucide:calendar',
    },
    {
      label: 'Webs y perfiles',
      value: String(maker.chapters.length),
      suffix: '',
      icon: 'lucide:globe',
    },
    {
      label: 'Con computador',
      value: String(Math.max(0, age - FIRST_COMPUTER_AGE)),
      suffix: 'años',
      icon: 'lucide:monitor',
    },
    {
      label: 'Mundos creativos',
      value: String(worlds.length),
      suffix: '',
      icon: 'lucide:gamepad-2',
    },
  ];
}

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
    title: 'Mayoría de edad y un plan de 20 años',
    description: 'Las 9 fases de vida mapeadas hasta 2046+',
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
    description: 'Construcciones épicas: Ciudadela, Wayne Manor, Nether Fort, Hub',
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
    title: 'Web personal',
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
