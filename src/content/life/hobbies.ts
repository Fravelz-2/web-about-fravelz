export interface Hobby {
  id: string;
  title: string;
  description: string;
  /** Iconify / icons0 id */
  icon: string;
  color: string;
}

export const hobbies: Hobby[] = [
  {
    id: "webdev",
    title: "Web & Frontend",
    description:
      "Construir interfaces y herramientas propias. React, TypeScript y animación web cuando hace falta.",
    icon: "lucide:code-2",
    color: "from-cyan-500 to-blue-600",
  },
  {
    id: "linux",
    title: "Linux & Setup",
    description:
      "Arch + Sway, tipografía del sistema, scripts y un entorno a medida que no me frena.",
    icon: "lucide:terminal",
    color: "from-amber-500 to-orange-600",
  },
  {
    id: "minecraft",
    title: "Minecraft",
    description:
      "Fravelz World, builds épicas y la película como escuela visual del canal.",
    icon: "lucide:boxes",
    color: "from-emerald-500 to-green-700",
  },
  {
    id: "blender",
    title: "Blender",
    description: "Motion graphics, renders y shorts 3D para Fravelz Games.",
    icon: "lucide:box",
    color: "from-orange-500 to-red-600",
  },
  {
    id: "music",
    title: "Música",
    description: "Beats y loops en LMMS para videos y experimentos de sound design.",
    icon: "lucide:music",
    color: "from-purple-500 to-pink-600",
  },
  {
    id: "drawing",
    title: "Dibujo",
    description:
      "Bocetos y conceptos en Krita cuando necesito pensar en imágenes, no en código.",
    icon: "lucide:paintbrush",
    color: "from-rose-500 to-fuchsia-600",
  },
];
