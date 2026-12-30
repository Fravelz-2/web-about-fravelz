import { webs } from "./webs";

export const siteConfig = {
  name: "Fravelz",
  fullName: "Francisco Javier Vélez Otavo",
  title: "Fravelz — Sobre mí",
  description:
    "Historia personal de Fravelz: película de scroll, proyectos web, valores, mundos, hobbies y el plan de 9 fases de vida.",
  url: "https://web-about-fravelz.vercel.app",
  portfolioUrl: webs.portfolio,
  email: "fravelz@proton.me",
  github: "https://github.com/Fravelz-2",
  discord: "fravelz",
  location: "Bogotá, Colombia",
  ogImage: "/images/image-hero.png",
  locale: "es_CO",
} as const;
