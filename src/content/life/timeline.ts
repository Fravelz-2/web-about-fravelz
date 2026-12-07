// Timeline personal de Fravelz
// NO es un CV, es mi historia real

export interface TimelineEvent {
  id: string;
  year: string;
  age: string;
  title: string;
  description: string;
  category: 'birth' | 'milestone' | 'phase' | 'future';
  icon: string;
}

export const timeline: TimelineEvent[] = [
  {
    id: 'birth',
    year: '2008',
    age: '0',
    title: 'Nace Fravelz',
    description: '19 de mayo de 2008. Bogotá, Colombia.',
    category: 'birth',
    icon: 'lucide:sparkles',
  },
  {
    id: 'learning',
    year: '2024-2026',
    age: '16-18',
    title: 'Aprendiendo, Creando, Construyendo',
    description:
      'Programación, Blender, Minecraft, música. Descubriendo mis herramientas y construyendo Fravelz World. Sin plan claro aún, pero con hambre de crear.',
    category: 'milestone',
    icon: 'lucide:wrench',
  },
  {
    id: 'phase1-start',
    year: 'Nov 2026',
    age: '18',
    title: 'Inicio de la Fase 1',
    description:
      'El plan de 9 fases se activa. Fase 1: Independencia. Crear canal YouTube faceless y conseguir independencia económica.',
    category: 'phase',
    icon: 'lucide:rocket',
  },
  {
    id: 'phase1-goal',
    year: '2027',
    age: '19',
    title: 'Meta: Lugar de Arriendo',
    description:
      'Tope de Fase 1. Objetivo: ingreso estable ≥4-5.5M COP/mes, lugar cómodo de arriendo 2-3M COP/mes. YouTube @fravelz-games monetizado.',
    category: 'phase',
    icon: 'lucide:home',
  },
  {
    id: 'phase2',
    year: '2028-2030',
    age: '20-22',
    title: 'Fase 2: Habilidades blandas',
    description:
      'Idiomas, cuerpo, mente, oficio. Película de Minecraft terminada. Piso de persona antes de mostrar la cara.',
    category: 'future',
    icon: 'lucide:book-open',
  },
  {
    id: 'phase3',
    year: '2031-2032',
    age: '23-24',
    title: 'Fase 3: Fama y redes',
    description:
      'Por primera vez, cara al mundo: redes, stream y Ayudando-Ando en cámara. Empieza al capacitarme para crear empresas. La vivienda propia no es esta fase.',
    category: 'future',
    icon: 'lucide:drama',
  },
  {
    id: 'phase4',
    year: '2033-2036',
    age: '25-28',
    title: 'Fase 4: Dinero y patrimonio',
    description:
      'Poder económico real: empresas, dinero y vivienda propia como patrimonio. Historia mundial, países y preparación política para la fase 5.',
    category: 'future',
    icon: 'lucide:globe-2',
  },
  {
    id: 'phase5',
    year: '2038',
    age: '30',
    title: 'Fase 5: Política',
    description:
      'Entrar a la política de forma directa. 7 agosto 2038: posesión como presidente de Colombia (si el plan funciona). Edad mínima legal cumplida el 19 mayo 2038.',
    category: 'future',
    icon: 'lucide:landmark',
  },
  {
    id: 'phase6-9',
    year: '2038-2046+',
    age: '30-38+',
    title: 'Fases 6-9: El Viaje Continúa',
    description:
      'Presidencia en ejercicio → Cargo mundial (ONU) → Cambio por sectores → Descanso. 20 años de plan.',
    category: 'future',
    icon: 'lucide:globe',
  },
];

// Hitos importantes para visualización rápida
export const keyMilestones = [
  { year: '2008', label: 'Nacimiento' },
  { year: '2026', label: 'Fase 1' },
  { year: '2027', label: 'Independencia' },
  { year: '2032', label: 'Mostrar cara' },
  { year: '2038', label: 'Presidencia' },
  { year: '2046+', label: 'Retiro' },
];
