// Las 9 Fases de Vida de Fravelz
// Fuente: Notas-Personales-Markdown / 0. Meta / 3. fases-de-vida.md
// (nombres y topes según la versión del 30 nov 2026)

export interface LifePhase {
  id: number;
  name: string;
  years: string;
  age: string;
  goal: string;
  description: string;
  keyPoints: string[];
  color: string;
}

export const lifePhases: LifePhase[] = [
  {
    id: 1,
    name: 'Independencia',
    years: '2026-2027',
    age: '18-19',
    goal: 'Lugar cómodo de arriendo que se paga solo',
    description:
      'Depender de mí mismo. Un arriendo de 2-3M COP al mes, con la vida alrededor, pagado con un ingreso que sostenga el mes durante tres meses. YouTube sin mostrar la cara como vehículo principal.',
    keyPoints: [
      'Ingreso de 4-5,5M COP/mes estable',
      'Mudanza hecha con 18-20M COP de colchón',
      'Canal @fravelz-games sin mostrar la cara',
      'Programación y edición como oficio, no como carrera',
    ],
    color: 'from-cyan-500 to-blue-600',
  },
  {
    id: 2,
    name: 'Habilidades blandas',
    years: '2028-2030',
    age: '19-22',
    goal: 'Defenderme en el mundo real: personas, problemas, persuasión',
    description:
      'Tener lo necesario para sostenerme frente a personas y problemas, con el arriendo ya pagado. Cuerpo y voz, idiomas, mente y conducta humana, sin manipulación. No se apaga: sigue durante la 3 y la 4.',
    keyPoints: [
      'Relaciones sociales y resolver problemas',
      'Persuadir sin perder el marco',
      'Idiomas a nivel útil',
      'Cuerpo, voz y mente',
      'Conducta humana, decisiones y ética del poder',
    ],
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: 3,
    name: 'Fama y redes',
    years: '2031-2032',
    age: '22-24',
    goal: 'Que se sepa quién soy y qué hago',
    description:
      'Mostrar la cara, redes, stream y un calendario con estructura. Empieza al capacitarme para crear empresas y termina al dejar el mundo empresarial por el político. La vivienda propia no es esta fase.',
    keyPoints: [
      'Mostrar la cara en cámara',
      'Redes y stream con calendario',
      'Ayudando-Ando y enseñar con oficio',
      'Un público que crece con la capacitación',
    ],
    color: 'from-purple-500 to-pink-600',
  },
  {
    id: 4,
    name: 'Dinero y patrimonio',
    years: '2033-2036',
    age: '24-28',
    goal: 'Poder económico real · patrimonio · preparación política',
    description:
      'Impacto que no depende solo de ser conocido: empresas, dinero y bienes. La vivienda propia entra aquí como patrimonio. Incluye la preparación para la política: historia mundial, países y conocimiento de estadista.',
    keyPoints: [
      'Empresas y poder económico real',
      'Vivienda propia como patrimonio',
      'Historia mundial y países',
      'Preparación política para la fase 5',
    ],
    color: 'from-amber-500 to-orange-600',
  },
  {
    id: 5,
    name: 'Política',
    years: '2037-2038',
    age: '28-30',
    goal: 'Llegar a la presidencia',
    description:
      'Impacto desde los derechos y los deberes. Entrar al sistema político (concejo, asesoría, organización) y llegar a la presidencia. Primera elección legal a los 30 años; posesión el 7 de agosto de 2038.',
    keyPoints: [
      'Edad mínima legal: 30 años (19 may 2038)',
      'Primera vuelta: 30 may 2038',
      'Posesión: 7 ago 2038',
      'Concejo → presidencia',
    ],
    color: 'from-red-500 to-rose-600',
  },
  {
    id: 6,
    name: 'Presidencia y región',
    years: '2038-2040',
    age: '30-32',
    goal: 'Transformar el país · unión latinoamericana',
    description:
      'Presidencia en ejercicio. Rediseñar el país, manejar las relaciones internacionales e impulsar la unión latinoamericana. Si se gana, el mandato corre hasta el 7 de agosto de 2042.',
    keyPoints: [
      'Rediseñar el país',
      'Unión latinoamericana',
      'Poder en relaciones internacionales',
      'Hechos medibles en el país y en la región',
    ],
    color: 'from-green-500 to-emerald-600',
  },
  {
    id: 7,
    name: 'Cargo mundial',
    years: '2041-2042',
    age: '32-34',
    goal: 'Cargo mundial (ONU o equivalente)',
    description:
      'Puestos de poder a nivel mundial. El puente no es el título: son la experiencia, los aprendizajes, los contactos y la reputación ganados en las fases 5 y 6.',
    keyPoints: [
      'Secretario general de la ONU o equivalente',
      'La presidencia como puente',
      'Contactos y reputación global',
      'Puerta: fase 6 cumplida',
    ],
    color: 'from-sky-500 to-cyan-600',
  },
  {
    id: 8,
    name: 'Cambio por sectores',
    years: '2043-2045',
    age: '34-37',
    goal: 'Cambiar el mundo por sectores',
    description:
      'Impulsar cambios eficientes en todos los países, por sectores: pobreza, desigualdad, progreso y guerras. El método es sectorial y repetible, no un discurso único para todo el planeta.',
    keyPoints: [
      'Todos los países, no uno',
      'Por sectores: pobreza, desigualdad, guerras',
      'Arquitectura institucional y métricas',
      'Puerta: fase 7 en marcha',
    ],
    color: 'from-violet-500 to-purple-600',
  },
  {
    id: 9,
    name: 'Descanso',
    years: '2046+',
    age: '37+',
    goal: 'Descanso · cierre consciente',
    description:
      'Dejar los puestos mundiales antes de que el poder se rompa. No es rendirse a mitad de camino: es el techo consciente. El cambio queda instalado o el asiento se suelta.',
    keyPoints: [
      'Dejar los cargos mundiales',
      'El poder rota rápido en la cima',
      'No hay fase 10',
      'El cambio queda instalado o se suelta',
    ],
    color: 'from-slate-500 to-gray-600',
  },
];

// Resumen de qué va en cada fase (para tooltips o detalles)
export const phasesSummary = {
  1: 'Independencia · Arriendo · YouTube sin cara',
  2: 'Habilidades blandas · Cuerpo · Mente · Idiomas',
  3: 'Fama y redes · Cara · Stream',
  4: 'Dinero y patrimonio · Historia mundial · Vivienda',
  5: 'Política · Concejo → presidencia',
  6: 'Presidencia · País · Unión latinoamericana',
  7: 'Cargo mundial · ONU o equivalente',
  8: 'Cambio por sectores · Todos los países',
  9: 'Descanso · Cierre',
};
