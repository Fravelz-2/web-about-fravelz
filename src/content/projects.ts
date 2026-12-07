import { webs } from "@/lib/webs";

export type MakerChapter = {
  id: string;
  title: string;
  repo: string;
  tag: string;
  summary: string;
  image: string;
  imageAlt: string;
  stack: readonly string[];
  /** Estado cuando no hay sitio publicado. */
  status?: string;
  siteUrl?: string;
  repoUrl?: string;
};

const chapters: readonly MakerChapter[] = [
  {
    id: "portafolio",
    title: "Portafolio web",
    repo: "WEB-Fravelz",
    tag: "Cara profesional",
    summary:
      "Mi portafolio público como desarrollador: proyectos, tecnologías, CV y contacto, en español, inglés, ruso y chino.",
    image: "/images/proyectos/portafolio.webp",
    imageAlt: "Inicio del portafolio web de Fravelz en tema oscuro",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    siteUrl: webs.portfolio,
    repoUrl: "https://github.com/FraVelz/WEB-Fravelz",
  },
  {
    id: "blender",
    title: "Portafolio 3D",
    repo: "WEB-Blender",
    tag: "Creador 3D",
    summary:
      "Galería de mi trabajo en Blender: shorts, escenarios de Minecraft, personajes, modelado y estudios, con vista 3D donde el proyecto lo pide.",
    image: "/images/proyectos/blender.webp",
    imageAlt: "Escenario de Minecraft en Blender con un creeper brillante",
    stack: ["Next.js", "Three.js", "TypeScript", "Tailwind CSS"],
    siteUrl: webs.blender,
    status: "En desarrollo",
  },
  {
    id: "fv",
    title: "FV",
    repo: "fv",
    tag: "Cara empresarial",
    summary:
      "Un lugar donde reúno mis canales, proyectos y enlaces, vistos como negocios, con modo claro y oscuro.",
    image: "/images/proyectos/fv.webp",
    imageAlt: "Inicio de la web FV con el logo en blanco sobre fondo negro",
    stack: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    siteUrl: webs.fv,
    status: "En desarrollo",
  },
  {
    id: "github",
    title: "Perfil de GitHub",
    repo: "FraVelz",
    tag: "Identidad en código",
    summary:
      "El README de mi perfil: quién soy, mi stack de frontend, backend, datos y herramientas, mis páginas principales y mis estadísticas.",
    image: "/images/proyectos/github.webp",
    imageAlt: "Ilustración de una persona programando frente a tres monitores",
    stack: ["Markdown", "GitHub"],
    siteUrl: "https://github.com/FraVelz",
  },
];

export const maker = {
  id: "proyectos",
  eyebrow: "Perfiles web",
  title: "Mis webs y perfiles",
  lead: "Cada sitio y perfil que tengo, con lo que muestra de mí.",
  chapters,
} as const;
