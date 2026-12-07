/**
 * Configuración de fechas objetivo para los countdowns.
 * Todas las fechas son medianoche en Colombia (America/Bogotá, UTC-5).
 * Cada fecha cae en el tope de una fase de fases-de-vida.md (30 nov 2026).
 * Modifica aquí tu fecha de nacimiento y las metas.
 */

import { midnightInTimeZone } from "@/lib/dates";
import { BIRTH_DAY, BIRTH_MONTH, BIRTH_YEAR } from "@/content/life/birth";

export type CountdownItem = {
  id: string;
  title: string;
  description: string;
  targetDate: Date;
  detailLevel: "full";
};

function buildCountdowns(): CountdownItem[] {
  const midnightColombia = (year: number, month: number, day: number) =>
    midnightInTimeZone(year, month, day);

  const countdowns: CountdownItem[] = [
    {
      // Fase 1 · Independencia (tope 2027, 19 años; el de 18 ya llegó en 2026).
      id: "responsabilidad",
      title: "Independencia y labrado de la tierra",
      description:
        "¿Cuál es la etapa en que una persona obtiene responsabilidad legal y debe sostenerse sola? Hubiera deseado tener buena tierra para no tener que labrarla.",
      targetDate: midnightColombia(BIRTH_YEAR + 18, BIRTH_MONTH, BIRTH_DAY),
      detailLevel: "full",
    },
    {
      // Fase 2 · Habilidades blandas (tope 2030, 22 años).
      id: "invisibilidad",
      title: "Invisibilidad y sembrado en la tierra",
      description:
        "¿Qué necesita un futbolista para llegar a ser de los mejores? Deseo ya tener una red de raíces debajo de la tierra: invisible, pero firme y propia.",
      targetDate: midnightColombia(BIRTH_YEAR + 20, BIRTH_MONTH, BIRTH_DAY),
      detailLevel: "full",
    },
    {
      // Fase 3 · Fama y redes (tope 2032, 24 años).
      id: "brote",
      title: "El brote de la tierra",
      description:
        "¿Qué necesita alguien para que lo conozcan? El brote sale a la superficie: la semilla por fin se deja ver y empieza a crecer a la vista de todos.",
      targetDate: midnightColombia(BIRTH_YEAR + 24, BIRTH_MONTH, BIRTH_DAY),
      detailLevel: "full",
    },
    {
      // Fase 4 · Dinero y patrimonio (tope 2036, 28 años).
      id: "eminencia",
      title: "Eminencia y poder de la tierra",
      description:
        "¿Qué pasa cuando alguien disfruta del fruto de su trabajo? Los frutos aparecen: poder económico, patrimonio y la base para entrar a la política.",
      targetDate: midnightColombia(BIRTH_YEAR + 28, BIRTH_MONTH, BIRTH_DAY),
      detailLevel: "full",
    },
    {
      // Fase 5 · Política (posesión 7 ago 2038; el cumpleaños 30 es el 19 may 2038).
      id: "amor-odio",
      title: "Amor y odio, la planta en su apogeo",
      description:
        "¿Es posible que todos te quieran? La planta da sombra y, en lo alto, toca las raíces de las demás: cada decisión pública la expone.",
      targetDate: midnightColombia(BIRTH_YEAR + 30, BIRTH_MONTH, BIRTH_DAY),
      detailLevel: "full",
    },
    {
      // Fase 6 · Presidencia y región (tope 2040, 32 años).
      id: "sombra-del-campo",
      title: "Sombra del campo: el árbol cuida a los vecinos",
      description:
        "¿Qué se le debe a quien da sombra? Presidencia en ejercicio: el árbol transforma su propio campo y busca que los árboles vecinos crezcan juntos (unión latinoamericana).",
      targetDate: midnightColombia(BIRTH_YEAR + 32, BIRTH_MONTH, BIRTH_DAY),
      detailLevel: "full",
    },
    {
      // Fase 7 · Cargo mundial (tope 2042, 34 años).
      id: "raices-ajenas",
      title: "Raíces ajenas: el árbol alcanza otras tierras",
      description:
        "¿Hasta dónde llegan las raíces? Cargo mundial: la experiencia y la reputación ganadas en el campo propio alcanzan tierras que no son las suyas.",
      targetDate: midnightColombia(BIRTH_YEAR + 34, BIRTH_MONTH, BIRTH_DAY),
      detailLevel: "full",
    },
    {
      // Fase 8 · Cambio por sectores (tope 1 ene 2045).
      id: "nueva-era",
      title: "Duda? - Nueva era de la tierra",
      description:
        "¿Hay cosas realmente necesarias o solo son interés personal? Inicio del año 2045 (medianoche en Colombia): el árbol crece tanto que necesita más espacio para crecer.",
      targetDate: midnightColombia(2045, 1, 1),
      detailLevel: "full",
    },
    {
      // Fase 9 · Descanso (desde 2046). Decisión consciente, no caída.
      id: "ignorancia",
      title: "Soltar las ramas: el árbol deja su lugar a tiempo",
      description:
        "¿Cómo se deja una posición alta sin caer? El poder rota rápido en la cima: el árbol suelta sus ramas a tiempo, por decisión propia, antes de que el peso lo decida.",
      targetDate: midnightColombia(BIRTH_YEAR + 40, BIRTH_MONTH, BIRTH_DAY),
      detailLevel: "full",
    },
    {
      id: "ambicion",
      title: "Ambición - el árbol deja semillas para el futuro",
      description:
        "¿He disfrutado de la vida? No lo sé, pero sí he llegado lejos. El árbol deja semillas para el futuro: en cualquier momento llegará su hora.",
      targetDate: midnightColombia(BIRTH_YEAR + 45, BIRTH_MONTH, BIRTH_DAY),
      detailLevel: "full",
    },
    {
      id: "tiempo",
      title: "Tiempo - fin del árbol",
      description:
        "¿Qué queda cuando el árbol ya no crece? El tiempo marca el fin de su ciclo; lo que queda son las semillas y la forma en que sostuvo el campo.",
      targetDate: midnightColombia(BIRTH_YEAR + 50, BIRTH_MONTH, BIRTH_DAY),
      detailLevel: "full",
    },
    {
      // Sin fase 10 en las notas: el legado son otros árboles, no una fase nueva.
      id: "nuevos-arboles",
      title: "Legado - cuatro nuevos árboles",
      description:
        "El cambio queda instalado: cuatro nuevos árboles crecen en el campo y ocupan el lugar del anterior, sin necesitar al primero para hacerlo.",
      targetDate: midnightColombia(BIRTH_YEAR + 55, BIRTH_MONTH, BIRTH_DAY),
      detailLevel: "full",
    },
    {
      // Sin respaldo en las notas de fases: revisar si se mantiene.
      id: "nueva-mision",
      title: "Nueva misión",
      description:
        "La ambición es mental. Espero que sepas y recuerdes cuál es el siguiente paso: siempre será ayudar a los demás granjeros, a lograr lo que tú has aprendido a lograr. Nunca pierdas la humildad: aunque seas el ejemplo para muchos, hay cosas que se pueden aprender de los demás.",
      targetDate: midnightColombia(BIRTH_YEAR + 60, BIRTH_MONTH, BIRTH_DAY),
      detailLevel: "full",
    },
  ];
  return countdowns;
}

export const COUNTDOWN_CONFIG = buildCountdowns();
