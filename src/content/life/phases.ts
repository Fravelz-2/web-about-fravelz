// Las 9 Fases de Vida de Fravelz
// Basado en ~/Documentos/personal/Notas-Personales-Markdown/0. Meta/3. fases-de-vida.md

export interface LifePhase {
  id: number;
  name: string;
  years: string;
  age: string;
  status: 'completed' | 'current' | 'upcoming';
  goal: string;
  description: string;
  keyPoints: string[];
  color: string;
}

export const lifePhases: LifePhase[] = [
  {
    id: 1,
    name: 'Estabilidad e Independencia',
    years: '2026-2027',
    age: '18-19',
    status: 'current',
    goal: 'Lugar cómodo de arriendo',
    description:
      'Conseguir independencia económica. Vivir en un lugar propio de arriendo con los gastos cubiertos. YouTube sin mostrar cara como vehículo principal.',
    keyPoints: [
      'Ingreso ≥4-5.5M COP/mes estable',
      'Canal YouTube @fravelz-games faceless',
      'Lugar de arriendo 2-3M COP/mes',
      'Programación como herramienta, no carrera',
    ],
    color: 'from-cyan-500 to-blue-600',
  },
  {
    id: 2,
    name: 'Formación Personal',
    years: '2028-2030',
    age: '19-22',
    status: 'upcoming',
    goal: 'Piso de persona: cuerpo, mente, habilidades',
    description:
      'Desarrollo personal completo. Idiomas, cuerpo, mente, oficio. La película de Minecraft como obra. Preparación sin mostrar cara aún.',
    keyPoints: [
      'Idiomas: inglés, ruso, coreano, chino, portugués',
      'Cuerpo y voz profesional',
      'Conducta humana y toma de decisiones',
      'Película de Minecraft terminada',
    ],
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: 3,
    name: 'Fama y Poder Real',
    years: '2031-2032',
    age: '22-24',
    status: 'upcoming',
    goal: 'Mostrar la cara · Casa propia',
    description:
      'Darse a conocer públicamente. Cara al mundo, redes, stream, estructura de propaganda. Comprar vivienda propia (apartamento o casa moderna).',
    keyPoints: [
      'Mostrar la cara por primera vez',
      'Ayudando-Ando en cámara',
      'Stream enseñando',
      'Comprar apartamento 2 hab. (~100M+ inicial)',
    ],
    color: 'from-purple-500 to-pink-600',
  },
  {
    id: 4,
    name: 'Poder Económico y Conocimiento',
    years: '2033-2036',
    age: '24-28',
    status: 'upcoming',
    goal: 'Millonario acomodado · Saber especializado',
    description:
      'Poder económico real. Fama consolidada. Conocimiento ultra especializado: historia mundial, países, geopolítica, formación de estadista.',
    keyPoints: [
      'Patrimonio y poder económico real',
      'Historia mundial completa',
      'Todos los países: sistemas, intereses',
      'Preparación para fases 5-9',
    ],
    color: 'from-amber-500 to-orange-600',
  },
  {
    id: 5,
    name: 'Camino al Poder Nacional',
    years: '2037-2038',
    age: '28-30',
    status: 'upcoming',
    goal: 'Llegar a la presidencia',
    description:
      'Entrar al sistema político. Concejo, asesoría, organización. Primera elección legal: 30 años (19 mayo 2038). Presidencia el 7 agosto 2038.',
    keyPoints: [
      'Edad mínima legal: 30 años (2038)',
      'Primera vuelta: 30 mayo 2038',
      'Posesión: 7 agosto 2038',
      'Concejo → Presidencia',
    ],
    color: 'from-red-500 to-rose-600',
  },
  {
    id: 6,
    name: 'Presidencia y Región',
    years: '2038-2040',
    age: '30-32',
    status: 'upcoming',
    goal: 'Transformar el país · Unión latinoamericana',
    description:
      'Presidencia en ejercicio. Transformar Colombia. Impulsar unión latinoamericana. Manejar poder en relaciones internacionales.',
    keyPoints: [
      'Mandato presidencial (hasta 2042)',
      'Rediseñar el país',
      'Unión latinoamericana',
      'Poder en RR.II.',
    ],
    color: 'from-green-500 to-emerald-600',
  },
  {
    id: 7,
    name: 'Liderazgo Mundial',
    years: '2041-2042',
    age: '32-34',
    status: 'upcoming',
    goal: 'Cargo mundial (ONU o equivalente)',
    description:
      'Puestos de poder a nivel mundial. Secretario general de la ONU o equivalente. Experiencia, aprendizajes, contactos y reputación global.',
    keyPoints: [
      'Cargo mundial de alto nivel',
      'Secretario General ONU o similar',
      'Reputación global',
      'Experiencia en liderazgo mundial',
    ],
    color: 'from-sky-500 to-cyan-600',
  },
  {
    id: 8,
    name: 'Cambio Global por Sectores',
    years: '2043-2045',
    age: '34-37',
    status: 'upcoming',
    goal: 'Cambiar el mundo por sectores',
    description:
      'Impulsar cambios eficientes en todos los países, por sectores: pobreza, desigualdad, progreso, guerras. Método sectorial y repetible.',
    keyPoints: [
      'Todos los países, no uno',
      'Por sectores: pobreza, desigualdad, guerras',
      'Arquitectura institucional',
      'Cambio mundial estructural',
    ],
    color: 'from-violet-500 to-purple-600',
  },
  {
    id: 9,
    name: 'Retiro',
    years: '2046+',
    age: '37+',
    status: 'upcoming',
    goal: 'Descanso · Cierre',
    description:
      'Dejar los puestos mundiales. No es rendirse a mitad de camino. Es el techo consciente: el cambio queda instalado o el asiento se suelta.',
    keyPoints: [
      'Dejar cargos mundiales',
      'El poder rota rápido en la cima',
      'No hay fase 10',
      'El cambio queda instalado o se suelta',
    ],
    color: 'from-slate-500 to-gray-600',
  },
];

// Resumen de qué va en cada fase (para tooltips o detalles)
export const phasesSummary = {
  1: 'YouTube sin cara · Arriendo · Independencia',
  2: 'Idiomas · Cuerpo · Mente · Película',
  3: 'Mostrar cara · Fama · Casa propia',
  4: 'Dinero real · Historia mundial · Geopolítica',
  5: 'Política · Concejo → Presidencia',
  6: 'Presidencia · País · Unión latinoamericana',
  7: 'ONU · Liderazgo mundial',
  8: 'Cambio mundial por sectores',
  9: 'Retiro · Descanso',
};
