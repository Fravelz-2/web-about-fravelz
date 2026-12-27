// Valores que me definen: ética, moral, sociales, políticos y creencias.
// Fuente en notas: Notas-Personales-Markdown/_Otros/0. Meta/10. valores-personales.md

export type ValueItem = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export type ValueGroup = {
  id: string;
  eyebrow: string;
  title: string;
  lead: string;
  items: ValueItem[];
};

export const valueGroups: ValueGroup[] = [
  {
    id: "etica",
    eyebrow: "Ética y moral",
    title: "Cómo quiero actuar",
    lead: "Lo que intento cumplir en mi vida diaria con las personas y conmigo.",
    items: [
      {
        id: "honestidad",
        title: "Honestidad",
        description: "Intento decir la verdad, también cuando cuesta.",
        icon: "lucide:eye",
      },
      {
        id: "responsabilidad",
        title: "Responsabilidad",
        description: "Me hago cargo de lo que hago y de lo que dejo de hacer.",
        icon: "lucide:shield-check",
      },
      {
        id: "respeto",
        title: "Respeto",
        description:
          "Trato con respeto a las personas, aunque piensen distinto a mí.",
        icon: "lucide:handshake",
      },
      {
        id: "coherencia",
        title: "Coherencia",
        description: "Quiero que lo que digo y lo que hago vayan de la mano.",
        icon: "lucide:scale",
      },
      {
        id: "no-danar",
        title: "No hacer daño",
        description: "Trato de no hacerle daño a nadie con mis decisiones.",
        icon: "lucide:heart-handshake",
      },
      {
        id: "palabra",
        title: "Cumplir mi palabra",
        description: "Si digo que voy a hacer algo, lo hago.",
        icon: "lucide:badge-check",
      },
      {
        id: "humildad",
        title: "Humildad",
        description:
          "Reconozco mis errores y acepto que puedo aprender de los demás.",
        icon: "lucide:sprout",
      },
      {
        id: "autocontrol",
        title: "Autocontrol",
        description:
          "Me cuido y llevo una vida sin vicios: no tomo alcohol ni fumo. Es una decisión personal, no pretendo que sea la de nadie más.",
        icon: "lucide:leaf",
      },
    ],
  },
  {
    id: "sociales",
    eyebrow: "Valores sociales",
    title: "La sociedad en la que creo",
    lead: "Cómo me gustaría que nos tratáramos y nos organizáramos.",
    items: [
      {
        id: "igualdad",
        title: "Igualdad de oportunidades",
        description:
          "Quien parte desde muy abajo no puede subir solo. Creo que el Estado debería ayudar a que todos lleguen tan lejos como su esfuerzo permita, sin quedar limitados por su situación de partida.",
        icon: "lucide:equal",
      },
      {
        id: "dignidad",
        title: "Dignidad",
        description:
          "Toda persona merece respeto y poder cubrir lo básico, como vivienda y comida.",
        icon: "lucide:users",
      },
      {
        id: "educacion",
        title: "Educación",
        description:
          "Es una de las mejores formas de cambiar una vida y una sociedad.",
        icon: "lucide:graduation-cap",
      },
      {
        id: "solidaridad",
        title: "Solidaridad",
        description: "Ayudar a quien lo necesita, sin esperar nada a cambio.",
        icon: "lucide:heart",
      },
      {
        id: "convivencia",
        title: "Convivencia y tolerancia",
        description: "Aprender a convivir con las diferencias.",
        icon: "lucide:smile",
      },
      {
        id: "comunidad",
        title: "Comunidad",
        description: "Cuidar lo cercano: la familia, los vecinos, la comunidad.",
        icon: "lucide:house",
      },
      {
        id: "trabajo",
        title: "Trabajo y esfuerzo",
        description: "Valoro el esfuerzo de cada persona y su aporte.",
        icon: "lucide:hammer",
      },
      {
        id: "bien-comun",
        title: "Bien común",
        description:
          "Imagino una sociedad donde todos colaboren en cubrir las necesidades básicas y otros avancen en ciencia y conocimiento técnico, usando la tecnología para que el bienestar no se concentre en pocos.",
        icon: "lucide:flask-conical",
      },
      {
        id: "salud",
        title: "Salud y prevención",
        description:
          "Creo que la ciencia debería ayudar a prevenir y tratar lo que afecta la plenitud de las personas.",
        icon: "lucide:stethoscope",
      },
      {
        id: "grano-positivo",
        title: "Un grano positivo",
        description:
          "Quiero aportar algo positivo al mundo, aunque sea pequeño y cercano.",
        icon: "lucide:globe",
      },
    ],
  },
  {
    id: "politicos",
    eyebrow: "Valores políticos",
    title: "Cómo pienso lo público",
    lead: "Mi postura general: centro, diálogo y reglas claras.",
    items: [
      {
        id: "libertad",
        title: "Libertad individual",
        description:
          "Cada persona debería poder decidir sobre su vida sin hacerle daño a otros.",
        icon: "lucide:bird",
      },
      {
        id: "democracia",
        title: "Democracia",
        description: "Creo en la democracia y en respetar las instituciones.",
        icon: "lucide:landmark",
      },
      {
        id: "estado-derecho",
        title: "Estado de derecho",
        description: "La ley debe valer igual para todos.",
        icon: "lucide:gavel",
      },
      {
        id: "justicia-social",
        title: "Justicia social",
        description: "El Estado debe ayudar a reducir la desigualdad.",
        icon: "lucide:scale",
      },
      {
        id: "centro",
        title: "Moderación y diálogo",
        description: "Prefiero conversar y buscar el centro antes que los extremos.",
        icon: "lucide:messages-square",
      },
      {
        id: "merito",
        title: "Mérito y esfuerzo",
        description: "Quien se esfuerza debería poder avanzar.",
        icon: "lucide:trending-up",
      },
      {
        id: "transparencia",
        title: "Transparencia",
        description: "Quiero gobiernos y organizaciones que rindan cuentas.",
        icon: "lucide:search",
      },
      {
        id: "paz",
        title: "Paz",
        description: "Rechazo la violencia como forma de hacer política.",
        icon: "lucide:dove",
      },
      {
        id: "mercado",
        title: "Mercado con reglas claras",
        description:
          "Creo en una economía de mercado con reglas claras y justas.",
        icon: "lucide:store",
      },
      {
        id: "innovacion",
        title: "Innovación",
        description:
          "Estoy abierto a innovar en áreas, en campos y, si hace falta, en la estructura política.",
        icon: "lucide:lightbulb",
      },
    ],
  },
  {
    id: "creencias",
    eyebrow: "Creencias y límites",
    title: "Lo que pienso y lo que rechazo",
    lead: "Mi postura sobre la fe y lo que no acepto.",
    items: [
      {
        id: "agnostico",
        title: "Agnóstico",
        description: "Soy agnóstico y respeto todas las creencias.",
        icon: "lucide:circle-help",
      },
      {
        id: "corrupcion",
        title: "Rechazo la corrupción",
        description: "Lo público y lo de todos no se usa para beneficio propio.",
        icon: "lucide:ban",
      },
      {
        id: "violencia",
        title: "Rechazo la violencia",
        description: "Los desacuerdos se resuelven hablando.",
        icon: "lucide:ban",
      },
      {
        id: "discriminacion",
        title: "Rechazo la discriminación",
        description: "Nadie vale menos por quién es.",
        icon: "lucide:ban",
      },
      {
        id: "extremismos",
        title: "Rechazo los extremismos",
        description: "Creo que ninguna idea justifica pasar por encima de las personas.",
        icon: "lucide:ban",
      },
      {
        id: "mentira",
        title: "Rechazo la mentira",
        description: "Tampoco la manipulación, ni para ganar una discusión.",
        icon: "lucide:ban",
      },
    ],
  },
];
