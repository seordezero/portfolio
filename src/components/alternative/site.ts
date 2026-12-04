// All text and structure of /alternative, in Spanish and English.
import { projects } from "../../data/projects";

export type Lang = "es" | "en";
export const MAIL = "seordezero@gmail.com";

export const tabs = ["research", "arch", "furniture", "tools", "feral", "cv", "contact"] as const;
export type Tab = (typeof tabs)[number];
const slugs: Record<Lang, Record<Tab, string>> = {
  es: { research: "investigacion", arch: "arquitectura", furniture: "muebles", tools: "herramientas", feral: "feral-taxonomy", cv: "cv", contact: "contacto" },
  en: { research: "research", arch: "architecture", furniture: "furniture", tools: "tools", feral: "feral-taxonomy", cv: "cv", contact: "contact" },
};

export const routes = (lang: Lang) => {
  const base = lang === "es" ? "/alternative/" : "/alternative/en/";
  return {
    home: base,
    tab: (k: Tab) => base + slugs[lang][k] + "/",
    project: (slug: string) => base + (lang === "es" ? "proyectos/" : "projects/") + slug + "/",
  };
};

// Built or not. ponytail: set by hand from the project texts; correct here if a project is misfiled.
const built: Record<string, boolean> = {
  "workshop-pucp-eth-zurich": true,
  "jiron-tumbes": false,
  "la-bienvenida": false,
  "cph-mothership": false,
};

const bySlug = (slugs: string[]) =>
  slugs.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);

export const work = {
  research: bySlug(["secciones-de-sonido", "master-advanced-architecture", "algoritmia"]),
  builtArch: bySlug(Object.keys(built).filter((s) => built[s])),
  unbuiltArch: bySlug(Object.keys(built).filter((s) => !built[s])),
  furniture: bySlug(["fable", "foldable-breakfast-table"]),
};

export const t = (lang: Lang) => {
  const es = lang === "es";
  return {
    lang,
    other: es
      ? { label: "EN", name: "English", lang: "en" as Lang }
      : { label: "ES", name: "Español", lang: "es" as Lang },
    name: "Sebastián Ortiz de Zevallos",
    roles: es
      ? ["Arquitecto", "Diseñador computacional", "Forward deployed creative"]
      : ["Architect", "Computational designer", "Forward deployed creative"],
    nav: (es
      ? { research: "Investigación", arch: "Arquitectura", furniture: "Muebles", tools: "Herramientas", feral: "Feral Taxonomy", cv: "CV", contact: "Contacto" }
      : { research: "Research", arch: "Architecture", furniture: "Furniture", tools: "Tools", feral: "Feral Taxonomy", cv: "CV", contact: "Contact" }) as Record<Tab, string>,
    summary: es
      ? "Arquitecto, urbanista y diseñador computacional, con base en Madrid. Trabajo entre el proyecto de arquitectura, el análisis urbano y el desarrollo de herramientas de diseño."
      : "Architect, urbanist and computational designer based in Madrid. I work across architectural design, urban analysis and the development of design tools.",
    sections: es
      ? { research: "Investigación", arch: "Arquitectura", built: "Construida", unbuilt: "No construida", furniture: "Muebles", tools: "Herramientas" }
      : { research: "Research", arch: "Architecture", built: "Built", unbuilt: "Unbuilt", furniture: "Furniture", tools: "Tools" },
    toolsText: es
      ? "Desarrollo herramientas que automatizan partes del proceso de diseño y visualización: leer una ciudad parcela a parcela, generar un patrón a partir de una figura, presentar un interior con su presupuesto. Las uso en mis proyectos y las implanto en otros estudios mediante consultoría y cursos."
      : "I develop tools that automate parts of the design and visualisation process: reading a city plot by plot, generating a pattern from a figure, presenting an interior with its budget. I use them in my own projects and implement them in other studios through consultancy and courses.",
    tools: [
      {
        name: "Mapea",
        line: es ? "Analiza la ciudad lote a lote, con los mismos doce valores en cualquier ciudad." : "Reads the city lot by lot, with the same twelve values in any city.",
        href: "/mapea-app/",
        state: es ? "Público" : "Public",
      },
      {
        name: es ? "Visor Goya" : "Goya viewer",
        line: es ? "Visor 3D de un interior con su presupuesto de mobiliario, opción por opción." : "3D viewer of an interior with its furniture budget, option by option.",
        href: "/goya58/",
        state: es ? "Con clave" : "Password",
      },
      {
        name: "Telar generator",
        line: es ? "Genera el patrón de un telar: una red de rombos cuyos colores forman una figura." : "Generates a loom pattern: a rhombus net whose colours form a figure.",
        href: "/telar-generator-by-ale/",
        state: es ? "Con clave" : "Password",
      },
    ],
    services: es ? ["Consultoría", "Cursos"] : ["Consultancy", "Courses"],
    feral: {
      title: "Feral Taxonomy",
      note: es ? "Serie de imágenes hechas en Midjourney." : "An image series made in Midjourney.",
      link: es ? "@feral_taxonomy en Instagram" : "@feral_taxonomy on Instagram",
      url: "https://www.instagram.com/feral_taxonomy/",
    },
    cv: {
      lead: es
        ? "Sebastián Ortiz de Zevallos es arquitecto, urbanista y diseñador computacional peruano, con base en Madrid. Ha trabajado en diseño conceptual de edificios en altura en Oriente Medio y en consultorías de gran escala, y desarrolla herramientas propias para el proyecto, el análisis urbano y la visualización."
        : "Sebastián Ortiz de Zevallos is a Peruvian architect, urbanist and computational designer based in Madrid. He has worked on concept design for high- and mid-rise buildings in the Middle East and on large-scale consultancies, and develops his own tools for design, urban analysis and visualisation.",
      blocks: es
        ? [
            { h: "Experiencia", rows: [["2024–2026", "KEO International Consultants, Dubái. Diseño conceptual de edificios en altura y media altura en Kuwait, EAU y Arabia Saudí."], ["2023–2024", "WMA Architects, Barcelona. Consultorías para NEOM."]] },
            { h: "Formación", rows: [["2023", "Máster en Arquitectura Avanzada, IAAC, Barcelona."], ["2021", "Arquitectura y Urbanismo, PUCP, Lima."]] },
            { h: "Herramientas propias", rows: [["Pongo", "Plugin para Grasshopper, publicado en Food4Rhino."], ["Mapea", "Análisis urbano parcela a parcela."]] },
            { h: "Software", rows: [["", "Rhinoceros, Grasshopper, Revit, QGIS, Blender, Unreal, TouchDesigner, Python, C#."]] },
            { h: "Idiomas", rows: [["", "Español nativo, inglés C1, alemán C1."]] },
          ]
        : [
            { h: "Experience", rows: [["2024–2026", "KEO International Consultants, Dubai. Concept design of high- and mid-rise buildings in Kuwait, the UAE and Saudi Arabia."], ["2023–2024", "WMA Architects, Barcelona. Consultancies for NEOM."]] },
            { h: "Education", rows: [["2023", "Master in Advanced Architecture, IAAC, Barcelona."], ["2021", "Architecture and Urbanism, PUCP, Lima."]] },
            { h: "Own tools", rows: [["Pongo", "Grasshopper plugin, published on Food4Rhino."], ["Mapea", "Plot-by-plot urban analysis."]] },
            { h: "Software", rows: [["", "Rhinoceros, Grasshopper, Revit, QGIS, Blender, Unreal, TouchDesigner, Python, C#."]] },
            { h: "Languages", rows: [["", "Spanish (native), English C1, German C1."]] },
          ],
    },
    contact: {
      text: es
        ? "Para proyectos, consultoría o cursos, escriba a"
        : "For projects, consultancy or courses, write to",
      based: es ? "Madrid · también en remoto" : "Madrid · also remote",
      links: [
        ["LinkedIn", "https://www.linkedin.com/in/sebasti%C3%A1n-ortiz-de-zevallos-rodrigo-87b0211ba/"],
        ["GitHub", "https://github.com/seordezero"],
        ["Instagram", "https://www.instagram.com/feral_taxonomy/"],
      ],
    },
    projectBack: es ? "Volver" : "Back",
    classic: es ? "Ver la web anterior" : "See the previous site",
  };
};

// Feral Taxonomy images, in reading order for its page.
export const feralImages = [3, 1, 10, 4, 7, 2, 12, 5, 9, 6, 11, 8].map((n) => `/alternative/feral/${String(n).padStart(2, "0")}.jpg`);
