import { lifePhases } from '@/content/life/phases';
import { getAge, getCurrentPhase } from '@/lib/lifeNow';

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

  return {
    name: 'Francisco Vélez',
    alias: 'Fravelz',
    birthDate: '2008-05-19',
    age,
    location: 'Bogotá, Colombia',
    currentPhase: phase.id,
    totalPhases: lifePhases.length,

    bio: {
      short: `Tengo ${age} años. Estoy aprendiendo cosas nuevas y planifico lo que quiero lograr.`,
      long: `Vivo en Bogotá. Planifico lo que quiero lograr y avanzo paso a paso: aprender cosas nuevas cada día, construir lo que me propongo y ser constante.

Quiero aportar un grano positivo al mundo, aunque sea pequeño y cercano.`,
      quote: 'Un grano positivo a la vez.',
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

// Datos personales (sencillos, sin cifras de planes ni conteos)
export function getPersonalStats(now: Date = new Date()) {
  const age = getAge(now);

  return [
    { label: 'Edad', value: String(age), suffix: 'años', icon: 'lucide:cake' },
    { label: 'Ciudad', value: 'Bogotá', suffix: '', icon: 'lucide:map-pin' },
    {
      label: 'Estilo de vida',
      value: 'Sin alcohol ni tabaco',
      suffix: '',
      icon: 'lucide:leaf',
    },
    {
      label: 'Lo que busco',
      value: 'Aprender y aportar',
      suffix: '',
      icon: 'lucide:target',
    },
  ];
}

// Valores y principios
export const values = [
  {
    id: 'orden',
    title: 'Orden y control',
    description:
      'Quiero tener las cosas ordenadas y saber qué hago y por qué.',
    icon: 'lucide:list-checks',
  },
  {
    id: 'disciplina',
    title: 'Disciplina y constancia',
    description:
      'Avanzar un poco cada día, aunque no tenga ganas.',
    icon: 'lucide:repeat',
  },
  {
    id: 'aprendizaje',
    title: 'Aprender siempre',
    description:
      'Estoy aprendiendo cosas nuevas y quiero seguir haciéndolo.',
    icon: 'lucide:book-open',
  },
  {
    id: 'innovacion',
    title: 'Innovación',
    description:
      'Quiero probar ideas nuevas y buscar mejores maneras de hacer las cosas.',
    icon: 'lucide:lightbulb',
  },
  {
    id: 'independencia',
    title: 'Independencia',
    description:
      'Quiero valerme por mí mismo y tomar mis propias decisiones.',
    icon: 'lucide:compass',
  },
  {
    id: 'sin-pareja',
    title: 'Mi tiempo, mis prioridades',
    description:
      'Nunca he tenido pareja y no está en mis planes. Prefiero dedicar mi tiempo a lo que estoy construyendo.',
    icon: 'lucide:hourglass',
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
