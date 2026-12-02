// All text for /alternative, in Spanish and English. One fixed spec grid:
// every reference answers the same four lines, so only the cells change.
export type Lang = "es" | "en";
export type State = "public" | "locked" | "demo" | "soon" | "open";

const MAIL = "seordezero@gmail.com";
// ponytail: Food4Rhino blocks automated checks (403); swap for Pongo's exact page.
const PONGO_URL = "https://www.food4rhino.com/en/browse?searchText=pongo";

export interface Ref {
  ref: string;
  id: string;
  
  name: string;
  line: string;
  state: State;
  spec: [string, string][];
  link?: { href: string; label: string };
}
export interface Family {
  n: string;
  id: string;
  title: string;
  note: string;
  refs: Ref[];
}

const stateLabel: Record<Lang, Record<State, string>> = {
  es: { public: "Público", locked: "Con clave", demo: "Demo", soon: "En preparación", open: "Disponible" },
  en: { public: "Public", locked: "Password", demo: "Demo", soon: "In preparation", open: "Available" },
};

export function copy(lang: Lang) {
  const es = lang === "es";
  const mailto = (subject: string) => `mailto:${MAIL}?subject=${encodeURIComponent(subject)}`;
  const order = mailto(es ? "Conversación de 30 minutos" : "30-minute conversation");

  const families: Family[] = [
    {
      n: "0",
      id: "instrumentos",
      title: es ? "Instrumentos" : "Instruments",
      note: es
        ? "Herramientas que he escrito y uso en proyectos reales."
        : "Tools I wrote and use on real projects.",
      refs: [
        {
          ref: "01", id: "pongo", name: "Pongo",
          line: es ? "Plugin para Grasshopper: mueve geometría con datos externos." : "Grasshopper plugin: drives geometry with outside data.",
          state: "public",
          spec: es
            ? [["Entra", "Audio, terreno, tablas"], ["Sale", "Curvas, superficies y geometría ordenada"], ["Para", "Quien trabaja en Rhino y Grasshopper"], ["Condiciones", "Gratis y de código abierto"]]
            : [["In", "Audio, terrain, tables"], ["Out", "Curves, surfaces and sorted geometry"], ["For", "Anyone working in Rhino and Grasshopper"], ["Terms", "Free and open source"]],
          link: { href: PONGO_URL, label: es ? "Ver en Food4Rhino" : "See on Food4Rhino" },
        },
        {
          ref: "02", id: "mapea", name: "Mapea",
          line: es ? "Analiza la ciudad lote a lote, con los mismos 12 valores en cualquier ciudad." : "Reads the city lot by lot, with the same 12 values in any city.",
          state: "public",
          spec: es
            ? [["Entra", "Catastro, planeamiento y OpenStreetMap"], ["Sale", "Cada lote con sus valores, comparable y en 3D"], ["Para", "Quien compra o promueve a pequeña escala"], ["Ciudades", "Carabanchel (Madrid) y Barranco (Lima)"]]
            : [["In", "Cadastre, zoning and OpenStreetMap"], ["Out", "Every lot with its values, comparable and in 3D"], ["For", "Small-scale buyers and developers"], ["Cities", "Carabanchel (Madrid) and Barranco (Lima)"]],
          link: { href: "/mapea-app/", label: es ? "Abrir Mapea" : "Open Mapea" },
        },
        {
          ref: "03", id: "telar", name: "Telar",
          line: es ? "Generador de telares: una red de rombos cuyos colores forman una figura." : "Loom generator: a rhombus net whose colours form a figure.",
          state: "locked",
          spec: es
            ? [["Entra", "Una figura y una paleta"], ["Sale", "El patrón del telar, pieza por pieza"], ["Para", "Una obra textil hecha a mano"], ["Acceso", "Privado; se enseña en una conversación"]]
            : [["In", "A figure and a palette"], ["Out", "The loom pattern, piece by piece"], ["For", "A hand-made textile piece"], ["Access", "Private; shown in a conversation"]],
          link: { href: "/telar-generator-by-ale/", label: es ? "Entrar con clave" : "Enter with password" },
        },
        {
          ref: "04", id: "interiores", name: es ? "Interiores" : "Interiors",
          line: es ? "Visor 3D de un interior con su presupuesto de mobiliario, opción por opción." : "3D viewer of an interior with its furniture budget, option by option.",
          state: "demo",
          spec: es
            ? [["Entra", "El modelo de Rhino y la lista de piezas"], ["Sale", "Un visor para el cliente: recorre, cambia opciones y ve el total"], ["Para", "Reformas e interiores"], ["Demo", "Un piso real en Madrid, con clave"]]
            : [["In", "The Rhino model and the furniture list"], ["Out", "A client viewer: walk through, swap options, see the total"], ["For", "Renovations and interiors"], ["Demo", "A real flat in Madrid, password-protected"]],
          link: { href: "/goya58/", label: es ? "Entrar con clave" : "Enter with password" },
        },
      ],
    },
    {
      n: "1",
      id: "servicios",
      title: es ? "Servicios para estudios" : "Services for studios",
      note: es
        ? "Para sistematizar el proceso de tu estudio con IA, con criterio de arquitecto."
        : "To systematise your studio's process with AI, with an architect's judgement.",
      refs: [
        {
          ref: "10", id: "cursos", name: es ? "Herramientas y cursos" : "Tools and courses",
          line: es ? "Para empezar por tu cuenta." : "To start on your own.",
          state: "soon",
          spec: es
            ? [["Incluye", "Las herramientas y cómo usarlas en un proyecto"], ["Para", "Estudios que quieren probar antes de contratar"], ["Formato", "En línea"], ["Cuándo", "Próximamente"]]
            : [["Includes", "The tools and how to use them on a project"], ["For", "Studios that want to try before hiring"], ["Format", "Online"], ["When", "Coming soon"]],
        },
        {
          ref: "11", id: "sesiones", name: es ? "Sesiones" : "Sessions",
          line: es ? "Para adaptar las herramientas a tu estudio." : "To fit the tools to your studio.",
          state: "open",
          spec: es
            ? [["Incluye", "Trabajo sobre tus proyectos y tu forma de trabajar"], ["Para", "Estudios con un problema concreto"], ["Formato", "En remoto"], ["Primera", "30 minutos, gratis"]]
            : [["Includes", "Work on your projects and the way you work"], ["For", "Studios with a concrete problem"], ["Format", "Remote"], ["First one", "30 minutes, free"]],
          link: { href: order, label: es ? "Pedir conversación" : "Ask for a conversation" },
        },
        {
          ref: "12", id: "implantacion", name: es ? "Implantación" : "Implementation",
          line: es ? "Entro en tu estudio, monto el sistema dentro de tu proceso y me voy cuando funciona sin mí." : "I join your studio, build the system inside your process, and leave when it works without me.",
          state: "open",
          spec: es
            ? [["Incluye", "El sistema montado con tus proyectos y tu equipo formado"], ["Para", "Estudios que quieren cambiar su forma de trabajar"], ["Duración", "Dos o tres semanas"], ["Empieza", "Con una conversación"]]
            : [["Includes", "The system built with your projects, your team trained"], ["For", "Studios that want to change how they work"], ["Length", "Two or three weeks"], ["Starts", "With a conversation"]],
          link: { href: order, label: es ? "Pedir conversación" : "Ask for a conversation" },
        },
      ],
    },
    {
      n: "2",
      id: "arquitectura",
      title: es ? "Arquitectura" : "Architecture",
      note: es
        ? "Encargos de arquitectura, con las mismas herramientas."
        : "Architecture commissions, with the same tools.",
      refs: [
        {
          ref: "20", id: "cabida", name: es ? "Cabida y viabilidad" : "Massing and feasibility",
          line: es ? "Qué cabe en un lote y si compensa, antes de comprar." : "What fits on a lot and whether it pays, before you buy.",
          state: "open",
          spec: es
            ? [["Entra", "El lote y su normativa"], ["Sale", "Volumen permitido, superficie y números"], ["Para", "Pequeños inversores y promotores"], ["Con", "Mapea"]]
            : [["In", "The lot and its regulations"], ["Out", "Allowed volume, floor area and figures"], ["For", "Small investors and developers"], ["With", "Mapea"]],
        },
        {
          ref: "21", id: "reformas", name: es ? "Reformas e interiores" : "Renovations and interiors",
          line: es ? "Proyecto y presupuesto, con un visor para decidir." : "Design and budget, with a viewer to decide.",
          state: "open",
          spec: es
            ? [["Entra", "Tu casa y lo que quieres de ella"], ["Sale", "Opciones comparables, planos y presupuesto"], ["Para", "Particulares"], ["Con", "Interiores"]]
            : [["In", "Your home and what you want from it"], ["Out", "Comparable options, drawings and budget"], ["For", "Homeowners"], ["With", "Interiors"]],
        },
        {
          ref: "22", id: "concursos", name: es ? "Concursos" : "Competitions",
          line: es ? "Diseño computacional e imágenes para concursos, junto a un estudio colegiado." : "Computational design and images for competitions, alongside a licensed studio.",
          state: "open",
          spec: es
            ? [["Entra", "Las bases y el lugar"], ["Sale", "Análisis, propuesta y paneles"], ["Para", "Estudios con un pico de trabajo"], ["Formato", "En remoto"]]
            : [["In", "The brief and the site"], ["Out", "Analysis, proposal and boards"], ["For", "Studios at a workload peak"], ["Format", "Remote"]],
        },
        {
          ref: "23", id: "visualizacion", name: es ? "Visualización" : "Visualisation",
          line: es ? "Renders con IA que respetan el proyecto: la geometría y la cámara mandan." : "AI renders that respect the design: geometry and camera stay in charge.",
          state: "open",
          spec: es
            ? [["Entra", "Tu modelo y una vista"], ["Sale", "Imágenes en 4K, en horas y no en días"], ["Para", "Estudios y concursos"], ["Regla", "La máquina no cambia el edificio"]]
            : [["In", "Your model and a view"], ["Out", "4K images, in hours rather than days"], ["For", "Studios and competitions"], ["Rule", "The machine does not change the building"]],
        },
      ],
    },
  ];

  return {
    lang,
    other: es ? { href: "/alternative/en/", label: "EN", name: "English" } : { href: "/alternative/", label: "ES", name: "Español" },
    title: es ? "Instrumentos de diseño · Sebastián Ortiz de Zevallos" : "Design instruments · Sebastián Ortiz de Zevallos",
    description: es
      ? "Práctica de arquitectura y diseño computacional."
      : "Architecture and computational design practice.",
    catalogue: es ? "Catálogo · Arquitectura y sistemas de diseño" : "Catalogue · Architecture and design systems",
    h1: es ? "Instru&shy;mentos de diseño" : "Design instru&shy;ments",
    thesis: es
      ? "Práctica de arquitectura y diseño computacional."
      : "Architecture and computational design practice.",
    lines: es
      ? ["Desarrollo de herramientas para automatizar procesos de diseño y visualización", "Consultoría", "Cursos"]
      : ["Tools that automate design and visualisation processes", "Consultancy", "Courses"],
    feral: {
      title: "Feral Taxonomy",
      note: es ? "Serie de imágenes hechas en Midjourney." : "An image series made in Midjourney.",
      link: es ? "@feral_taxonomy en Instagram" : "@feral_taxonomy on Instagram",
    },
    orderLabel: es ? "Contacto" : "Contact",
    orderNote: es ? "primera conversación de 30 minutos" : "initial 30-minute conversation",
    order,
    indexTitle: es ? "Índice de referencias" : "Reference index",
    familyLabel: es ? "Familia" : "Family",
    workTitle: es ? "Obra" : "Work",
    workNote: es ? "Proyectos donde se probó el método." : "Projects where the method was tested.",
    goTo: es ? "Ir a la referencia" : "Go to reference",
    states: stateLabel[lang],
    families,
    slip: {
      title: es ? "Hoja de pedido" : "Order form",
      item: es ? "Conversación de 30 minutos" : "30-minute conversation",
      price: es ? "Gratis" : "Free",
      body: es
        ? "Me cuentas cómo trabaja tu estudio. Te digo qué sistematizaría primero, y qué no tocaría."
        : "You tell me how your studio works. I tell you what I would systematise first, and what I would leave alone.",
      mail: MAIL,
      based: es ? "Madrid y Lima · en remoto" : "Madrid and Lima · remote",
    },
    about: es
      ? "Sebastián Ortiz de Zevallos. Arquitecto y urbanista (PUCP, Lima), máster en Arquitectura Avanzada (IAAC, Barcelona). Diseño computacional, datos urbanos y audiovisual."
      : "Sebastián Ortiz de Zevallos. Architect and urbanist (PUCP, Lima), Master in Advanced Architecture (IAAC, Barcelona). Computational design, urban data and audiovisual work.",
    classic: es ? "Ver la web anterior" : "See the previous site",
  };
}
