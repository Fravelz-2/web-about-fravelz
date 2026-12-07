import sequenceManifestJson from "./filmSequence.manifest.json";

export type FilmKen = "in" | "out" | "left" | "right";

export type FilmSceneMode = "still" | "frames";

export type FilmScene = {
  id: string;
  index: number;
  chapter: string;
  title: string;
  body: string[];
  quote?: string;
  visual: string;
  /** Ken Burns direction (still scenes) */
  ken: FilmKen;
  /** still = full-bleed image; frames = caption only during frame arc */
  mode?: FilmSceneMode;
};

export type FilmFrameCue = {
  sceneId: string;
  frameStart: number;
  frameEnd: number;
};

export type FilmFrameManifest = {
  version: number;
  fps: number;
  width: number;
  height: number;
  frameCount: number;
  framePattern: string;
  basePath: string;
  provisional?: boolean;
  cues: FilmFrameCue[];
  posters: {
    start: string;
    soledad: string;
    youtube: string;
  };
};

/** Bundled at build time so the frame arc works without a client fetch race. */
export const filmSequenceManifest = sequenceManifestJson as FilmFrameManifest;

/** Scroll weight of the frame arc relative to one still scene. */
export const filmFrameArc = {
  enabled: true,
  manifestUrl: "/images/film/sequence/manifest.json",
  /** How many “scene units” of scroll the frame journey occupies */
  scrollUnits: 2.6,
  /** Scene ids whose captions ride on the frame arc */
  sceneIds: ["infancia", "anos-despues", "primera-maquina"] as const,
} as const;

export const filmMeta = {
  id: "vida",
  hint: "Scroll para proyectar · subir para rebobinar",
  endHint: "Continúa hacia los proyectos",
  yearsLaterLabel: "Años después",
} as const;

export const filmScenes: FilmScene[] = [
  {
    id: "title",
    index: 0,
    chapter: "Título",
    title: "Fravelz",
    body: [
      "Una memoria íntima. No un portafolio.",
      "Francisco Javier Vélez Otavo — Bogotá.",
    ],
    quote:
      "El efecto mariposa: los pequeños cambios pueden construir grandes cosas. ¿Cuál será el desencadenante de esta historia?",
    visual: "/images/logo-fravelz.png",
    ken: "in",
    mode: "still",
  },
  {
    id: "nacimiento",
    index: 1,
    chapter: "Nacimiento",
    title: "Una noche en Modelia",
    body: [
      "Sábado 19 de mayo de 2008. En un culto de jóvenes de la Iglesia Pentecostal Unida de Colombia, en Modelia, mi madre —embarazada de siete meses— sintió fuertes dolores. Esa misma noche nací yo.",
      "Mi padre llegó del Valle del Cauca a Bogotá buscando oportunidades. Mi madre, del Tolima, cristiana de la IPUC, también había venido a la capital por una vida mejor.",
      "Se conocieron trabajando. Se enamoraron. Él no compartía su fe, pero la acompañaba por amor. Así empezó mi historia.",
    ],
    quote: "Así comenzó mi historia.",
    visual: "/images/film/birth-night.jpg",
    ken: "out",
    mode: "still",
  },
  {
    id: "infancia",
    index: 2,
    chapter: "Infancia",
    title: "Aprender a estar solo",
    body: [
      "Crecí en una casa de clase media-baja. Los sueldos apenas alcanzaban; el apoyo de familiares —tías y la comunidad de la iglesia— fue un pilar real en esos años.",
      "Mis padres trabajaban mucho. A menudo me quedaba solo. Al principio me sentía aislado y confundido. Con el tiempo aprendí a interpretar la soledad: no solo como ausencia, sino como espacio donde la conciencia despierta.",
      "Una noche, en silencio, comprendí algo que aún no sabía nombrar. No lloré. Pensé. Y ahí empezó a formarse la persona que después buscaría crear, entender y cuidar su propio mundo.",
    ],
    quote:
      "Cuando los pequeños problemas se acumulan, no se convierten en muchos problemas pequeños. Se convierten en un gran problema.",
    visual: "/images/film/childhood-window.jpg",
    ken: "left",
    mode: "frames",
  },
  {
    id: "anos-despues",
    index: 3,
    chapter: "Puente",
    title: "Años después",
    body: ["La cámara sale de esa ventana. El barrio sigue siendo el mismo; yo no."],
    visual: "/images/film/birth-night.jpg",
    ken: "out",
    mode: "frames",
  },
  {
    id: "primera-maquina",
    index: 4,
    chapter: "Primera máquina",
    title: "La puerta se abrió a los 9",
    body: [
      "A los 9 años llegó mi primera computadora. Al inicio era entretenimiento: series en YouTube, pantallas que pedían atención. Luego apareció La Geekipedia de Ernesto — y el mapa cambió.",
      "Raptor. Java. Python. Mis primeras interfaces gráficas. La frustración de que algo no compile. El asombro cuando sí. Dejé de ser solo espectador: empecé a hablar un idioma nuevo.",
      "No era un hobby casual. Era la forma en que la soledad se convertía en oficio — y el oficio, en esperanza.",
    ],
    quote: "Si algo se puede ver, también se puede construir.",
    visual: "/images/film/first-machine.jpg",
    ken: "in",
    mode: "frames",
  },
  {
    id: "exploracion",
    index: 5,
    chapter: "Exploración",
    title: "Ampliar el mapa",
    body: [
      "Con el tiempo exploré más allá de un solo camino: ciencia de datos con Pandas y NumPy, inteligencia artificial con TensorFlow y Keras, fundamentos de ciberseguridad, Bash, Linux.",
      "También escritorio — PyQt, PySide, Tkinter — y la web: HTML, CSS, JavaScript. Creé mi primera cuenta de GitHub… y años después perdí el acceso. En 2024 construí la que uso hoy.",
      "Ampliar el mapa no diluyó el foco: lo alimentó. Cada lenguaje, cada fracaso, cada repo fue una escena más de la misma película.",
    ],
    visual: "/images/film/exploration-code.jpg",
    ken: "right",
    mode: "still",
  },
  {
    id: "eleccion",
    index: 6,
    chapter: "Elección",
    title: "Elegir el ritmo propio",
    body: [
      "En septiembre, mientras cursaba décimo grado, dejé el colegio. Fue una decisión difícil — y también un acto de honestidad conmigo mismo.",
      "Los meses siguientes los dediqué a aprender a mi ritmo: de interfaces a productos, de tutoriales a proyectos vivos. La disciplina autodidacta no es libertad sin costo: exige estructura, paciencia y aceptar que nadie marca el horario por ti.",
      "Validar el bachillerato vía ICFES 11 sigue en el horizonte. El camino no es lineal; es mío.",
    ],
    quote: "Estudiar solo exige estructura. Elegir el ritmo propio también.",
    visual: "/images/film/choice-path.jpg",
    ken: "out",
    mode: "still",
  },
  {
    id: "presente",
    index: 7,
    chapter: "Presente",
    title: "1% mejor que ayer",
    body: [
      "Hoy vivo entre Arch Linux y un entorno que diseño a medida — Sway, automatizaciones, herramientas que respetan mi atención. Entreno. Practico mecanografía. Creo. Ajusto.",
      "Me mueve la prosperidad de la humanidad y el bienestar real de las personas: no como eslogan, sino como brújula. Quiero que lo que construya ayude a que más gente viva con dignidad y oportunidad.",
      "No me defino solo por lo que programo. Me defino por cómo aprendo, cómo cuido mi entorno y qué tipo de persona quiero ser. El oficio técnico es una herramienta; la persona que lo sostiene es el proyecto más largo.",
    ],
    quote: "El reflejo de quienes somos depende de los hábitos que tengamos.",
    visual: "/images/film/present-desk.jpg",
    ken: "in",
    mode: "still",
  },
  {
    id: "end-card",
    index: 8,
    chapter: "Fin del acto I",
    title: "Lo que construyo",
    body: [
      "Esta historia no lo cuenta todo. Es un resumen de algunos puntos de vista que recuerdo, no el 100 % de mi vida.",
      "Sigo detallándola y mejorándola: la narración cambia, aparecen textos nuevos y se suman párrafos de lo que vivo hoy.",
      "Sigue en Proyectos para ver mis webs y perfiles.",
    ],
    visual: "/images/logo-fravelz.png",
    ken: "out",
    mode: "still",
  },
];

export const filmStillScenes = filmScenes.filter((s) => (s.mode ?? "still") === "still");
export const filmFrameScenes = filmScenes.filter((s) => s.mode === "frames");

export function frameUrl(manifest: FilmFrameManifest, frameIndex1Based: number): string {
  const name = manifest.framePattern.replace(
    "%04d",
    String(frameIndex1Based).padStart(4, "0"),
  );
  return `${manifest.basePath}/${name}`;
}

export function cueForFrame(
  cues: FilmFrameCue[],
  frameIndex1Based: number,
): FilmFrameCue | null {
  for (const cue of cues) {
    if (frameIndex1Based >= cue.frameStart && frameIndex1Based <= cue.frameEnd) {
      return cue;
    }
  }
  return null;
}

export const navItems = [
  { id: "proyectos", label: "Proyectos" },
  { id: "valores", label: "Valores" },
  { id: "conectar", label: "Conectar" },
  { id: "vida", label: "Vida" },
] as const;
