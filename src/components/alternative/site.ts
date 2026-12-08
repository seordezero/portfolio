// All text and structure of /alternative, in Spanish and English.
import { projects, type Project } from "../../data/projects";

export type Lang = "es" | "en";
export const MAIL = "seordezero@gmail.com";

export const tabs = ["research", "arch", "furniture", "tools", "cv", "contact"] as const;
export type Tab = (typeof tabs)[number];
const slugs: Record<Lang, Record<Tab, string>> = {
  es: { research: "investigacion", arch: "arquitectura", furniture: "muebles", tools: "herramientas", cv: "cv", contact: "contacto" },
  en: { research: "research", arch: "architecture", furniture: "furniture", tools: "tools", cv: "cv", contact: "contact" },
};

export const routes = (lang: Lang) => {
  const base = lang === "es" ? "/" : "/en/";
  return {
    home: base,
    tab: (k: Tab) => base + slugs[lang][k] + "/",
    feral: base + (lang === "es" ? "investigacion/" : "research/") + "feral-taxonomy/",
    project: (slug: string) => base + (lang === "es" ? "proyectos/" : "projects/") + slug + "/",
  };
};

// Built or not. ponytail: set by hand from the project texts; correct here if a project is misfiled.
const built: Record<string, boolean> = {
  "playa-del-sol": true,
  "la-bienvenida": true,
  "remodelacion-varea": true,
  "jiron-tumbes": false,
  "goya-58": false,
};

// Projects that live only in /alternative: images in public/alternative/projects/<slug>/.
type Extra = Project & { base: string };
const extra = (slug: string, n: number, d: Omit<Project, "slug" | "images" | "cover" | "link" | "square" | "backdrop" | "ink" | "inkBackdrop" | "collaborators"> & { collaborators?: string[] }): Extra => ({
  slug, cover: 1, link: "", square: "", backdrop: "", ink: "", inkBackdrop: "", collaborators: [], ...d,
  base: `/alternative/projects/${slug}/`,
  images: Array.from({ length: n }, (_, i) => ({ file: `${String(i + 1).padStart(2, "0")}.jpg`, title: "", desc: "" })),
});
export const extras: Extra[] = [
  extra("playa-del-sol", 7, {
    title: "Casa en Playa del Sol", subtitle: "remodelación de una casa de playa, Asia, Lima", year: 2021, category: "Architecture", collaborators: ["Carolina Rivera"],
    body: [
      { type: "p", text: "Remodelación de una casa de playa, desde el levantamiento en 3D hasta la obra terminada: propuesta de diseño, mobiliario y paisajismo, planos de arquitectura y de detalle." },
      { type: "p", text: "La intervención cubre la estructura de ingreso, la lavandería, el home office, las salas, el dormitorio de huéspedes, la escalera, la cocina, el comedor, la terraza, la piscina y la azotea, con su mueble y su techo." },
    ],
  }),
  extra("remodelacion-varea", 3, {
    title: "Remodelación Varea", subtitle: "departamento, Barranco, Lima", year: 2021, category: "Architecture", collaborators: ["Carolina Rivera"],
    body: [{ type: "p", text: "Remodelación de un departamento en Barranco: distribución, mobiliario a medida y planos de detalle." }],
  }),
  { ...extra("goya-58", 5, {
    title: "Reforma Goya 58", subtitle: "vivienda, Madrid", year: 2026, category: "Architecture",
    body: [{ type: "p", text: "Reforma integral de una vivienda en Madrid: salón, comedor, despacho, dormitorio y entrada, con su mobiliario y su presupuesto." }],
  }), cover: 6 },
  extra("fable-encastre", 3, {
    title: "Encastre", subtitle: "escritorio, faBle", year: 2020, category: "Design",
    body: [{ type: "p", text: "Escritorio de faBle: tableros de madera cortados en CNC que se arman por encastre." }],
  }),
  extra("fable-prog", 4, {
    title: "Prog", subtitle: "estantería escalonada, faBle", year: 2020, category: "Design",
    body: [{ type: "p", text: "Estantería escalonada de faBle, de tableros cortados en CNC y armados por encastre." }],
  }),
  extra("fable-consola", 6, {
    title: "Consola", subtitle: "escritorio con repisa elevada, faBle", year: 2020, category: "Design",
    body: [{ type: "p", text: "Escritorio con una repisa elevada para la pantalla. Se arma por encastre." }],
  }),
  extra("fable-escuadra", 5, {
    title: "Escuadra", subtitle: "soporte elevador para laptop, faBle", year: 2020, category: "Design",
    body: [{ type: "p", text: "Soporte elevador para laptop pensado para la flexibilidad de uso, la ergonomía y la portabilidad. Una ligera inclinación sube la pantalla a una altura que mejora la postura. Sus piezas se encastran de tres maneras, también para sostener libros o tabletas." }],
  }),
  extra("credenza-goz", 5, {
    title: "Credenza GOZ", subtitle: "mueble de madera", year: 2026, category: "Design",
    body: [{ type: "p", text: "Credenza de madera diseñada para mi padre: fotos de estudio y planos de fabricación." }],
  }),
];
// Tools: each has a logo (its thumbnail), screenshots and charts drawn by portfolio-sources/tools-graphics.py.
const tool = (slug: string, files: string[], d: Pick<Project, "title" | "subtitle" | "year" | "link" | "body">): Extra => ({
  slug, cover: 1, square: "", backdrop: "", ink: "", inkBackdrop: "", collaborators: [], category: "Tool", ...d,
  base: `/alternative/projects/${slug}/`,
  images: files.map((file) => ({ file, title: "", desc: "" })),
});
export const toolProjects: Extra[] = [
  tool("mapea", ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg"], {
    title: "MAPEA", subtitle: "análisis urbano lote a lote", year: 2026, link: "https://sebastianortizdezevallos.com/mapea-app/",
    body: [
      { type: "p", text: "Herramienta de inversión inmobiliaria con cabeza de urbanista: da a cada lote de un distrito los mismos doce valores, de lo que dice la norma a la ciudad que lo rodea." },
      { type: "p", text: "Una sola base de código para Barranco, en Lima, y Carabanchel, en Madrid, con cuatro índices urbanos de 0 a 100 que significan lo mismo en las dos. Incluye navegador, comparador, cabida y una extensión que marca en el mapa los anuncios en venta." },
    ],
  }),
  tool("visor-goya", ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg"], {
    title: "Visor Goya", subtitle: "interior en 3D con su presupuesto", year: 2026, link: "",
    body: [
      { type: "p", text: "Visor web de un interior con su presupuesto de mobiliario. El modelo de Rhino se exporta tal cual y cada pieza de la hoja de compras es un objeto en 3D: se recorre el piso, se entra en cada ambiente y se cambian, ocultan o comparan las opciones mientras el total se recalcula." },
      { type: "p", text: "Hecho para la reforma de Goya 58: 49 piezas en seis ambientes, puertas, lámparas y estores que se abren y se encienden. El cliente entra con clave y lo que elige queda guardado en su dispositivo." },
    ],
  }),
  tool("telar", ["01.jpg", "02.jpg", "03.jpg"], {
    title: "Telar generator", subtitle: "patrones para una pieza textil", year: 2026, link: "",
    body: [
      { type: "p", text: "Generador paramétrico para una obra de Ale: cuatro telares colgados en una red fija de rombos cuyos colores, juntos, dibujan una figura. Separados, la figura desaparece." },
      { type: "p", text: "Se dibuja la figura a mano o por puntos y la herramienta reparte los colores rombo a rombo, con ruido, porosidad y grano para que el tejido no parezca impreso. Los diseños se guardan en línea y se exportan para tejer." },
    ],
  }),
  tool("pongo", ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg"], {
    title: "Pongo", subtitle: "plugin para Rhino y Grasshopper", year: 2026, link: "https://www.food4rhino.com/en/app/pongo",
    body: [
      { type: "p", text: "Herramientas que rehacía una y otra vez como clusters hasta que tuvo más sentido compilarlas. En Grasshopper, una pestaña con tres paneles: Audio convierte un WAV en curva o en notas MIDI; Mesh rehace una malla como superficie recortada o la parte con una curva proyectada; Util ordena, centra y divide curvas de cuatro maneras." },
      { type: "p", text: "En Rhino, un panel con tres páginas: Pamba guarda estados de un bloque, Pinta exporta pases por capa con su color de identificación y su material, y Library reúne comandos propios como una puerta paramétrica. Para Rhino 8 en Windows." },
    ],
  }),
];
// La Bienvenida keeps its original-site entry but shows its /alternative photograph.
const own = (slug: string, n: number) => {
  const p = projects.find((x) => x.slug === slug)!;
  return { ...p, cover: 1, base: `/alternative/projects/${slug}/`, images: Array.from({ length: n }, (_, i) => ({ file: `${String(i + 1).padStart(2, "0")}.jpg`, title: "", desc: "" })) } as Extra;
};
const owned = [own("la-bienvenida", 1)];
export const allProjects: Project[] = [...projects.filter((p) => !owned.some((o) => o.slug === p.slug)), ...extras, ...owned, ...toolProjects];
export const imageBase = (p: Project) => (p as Extra).base ?? `/images/${p.slug}/full/`;

// A project in the page's language: content projects carry their Spanish text in `es` (from project.es.txt).
export const loc = <P extends Project>(p: P, lang: Lang): P => (lang === "es" && p.es ? { ...p, ...p.es } : p);

const bySlug = (slugs: string[]) =>
  slugs.map((s) => allProjects.find((p) => p.slug === s)!).filter(Boolean);

export const work = {
  research: bySlug(["secciones-de-sonido", "algoritmia", "cph-mothership"]),
  builtArch: bySlug(Object.keys(built).filter((s) => built[s])),
  unbuiltArch: bySlug(Object.keys(built).filter((s) => !built[s])),
  furniture: bySlug(["foldable-breakfast-table", "credenza-goz", "fable-encastre", "fable-prog", "fable-consola", "fable-escuadra"]),
  tools: toolProjects,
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
      ? { research: "Investigación", arch: "Arquitectura", furniture: "Muebles", tools: "Herramientas", cv: "CV", contact: "Contacto" }
      : { research: "Research", arch: "Architecture", furniture: "Furniture", tools: "Tools", cv: "CV", contact: "Contact" }) as Record<Tab, string>,
    summary: es
      ? "Arquitecto, urbanista y diseñador computacional, con base en Madrid. Trabajo entre el proyecto de arquitectura, el análisis urbano y el desarrollo de herramientas de diseño."
      : "Architect, urbanist and computational designer based in Madrid. I work across architectural design, urban analysis and the development of design tools.",
    sections: es
      ? { research: "Investigación", arch: "Arquitectura", built: "Construida", unbuilt: "No construida", furniture: "Muebles", tools: "Herramientas" }
      : { research: "Research", arch: "Architecture", built: "Built", unbuilt: "Unbuilt", furniture: "Furniture", tools: "Tools" },
    toolsText: es
      ? "Desarrollo herramientas que automatizan partes del proceso de diseño y visualización: leer una ciudad parcela a parcela, generar un patrón a partir de una figura, presentar un interior con su presupuesto. Las uso en mis proyectos y las implanto en otros estudios mediante consultoría y cursos."
      : "I develop tools that automate parts of the design and visualisation process: reading a city plot by plot, generating a pattern from a figure, presenting an interior with its budget. I use them in my own projects and implement them in other studios through consultancy and courses.",
    // One short text per tab, in a box two cards wide at the start of its grid.
    researchText: es
      ? "Proyectos en los que la pregunta pesa más que el encargo: música convertida en forma, la autoconstrucción de Lima leída con algoritmos, una ciudad hecha con piezas de rascacielos para Copenhague y la imagen sintética como especie."
      : "Projects where the question weighs more than the brief: music turned into form, Lima's self-built city read through algorithms, a city made of skyscraper parts for Copenhagen, and the synthetic image as a species.",
    archText: es
      ? "Vivienda en Lima y Madrid, construida y en proyecto: remodelaciones, un club house y la reforma de un piso. Del levantamiento y la propuesta a los planos de detalle, el mobiliario y la obra."
      : "Housing in Lima and Madrid, built and unbuilt: refurbishments, a club house and the renovation of a flat. From the survey and the proposal to detail drawings, furniture and the building site.",
    furnitureText: es
      ? "Muebles diseñados para fabricarse: piezas de CNC autoensamblables, una mesa plegable para un departamento de 25 m² y una credenza de madera."
      : "Furniture designed to be made: self-assembling CNC pieces, a folding table for a 25 m² apartment and a wooden credenza.",
    services: es ? ["Consultoría", "Cursos"] : ["Consultancy", "Courses"],
    feral: {
      title: "Feral Taxonomy",
      note: es ? "La imagen sintética y su circulación automatizada." : "The synthetic image and its automated circulation.",
      abstract: es
        ? "Feral Taxonomy propone un archivo de especies sin referente: criaturas que no fueron observadas sino generadas, y cuya clasificación precede a su existencia. Si la taxonomía fue el dispositivo con el que la modernidad ordenó lo vivo, aquí el orden se invierte y el algoritmo ocupa el lugar del naturalista. La imagen deviene salvaje, en el sentido de lo que escapa a la domesticación del autor; también su difusión, delegada a un sistema que publica sin intención. El proyecto interroga los límites de la imagen generada por inteligencia artificial y de la automatización en Instagram: qué queda de la autoría, del archivo y de la mirada cuando producir y circular dejan de ser actos humanos."
        : "Feral Taxonomy proposes an archive of species without referent: creatures that were not observed but generated, and whose classification precedes their existence. If taxonomy was the apparatus through which modernity ordered the living, here the order is inverted and the algorithm takes the place of the naturalist. The image becomes feral, in the sense of what escapes the author's domestication; so does its circulation, delegated to a system that publishes without intention. The project questions the limits of AI-generated imagery and of automation on Instagram: what remains of authorship, of the archive and of the gaze once producing and circulating cease to be human acts.",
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
            { h: "Logros académicos", rows: [["2018", "Workshop PUCP–ETH Zürich, «A Room for Archeologists and Kids»."], ["", "Mención sobresaliente."], ["", "Academic Award of Excellence."]] },
            { h: "Herramientas propias", rows: [["Pongo", "Plugin para Grasshopper, publicado en Food4Rhino."], ["Mapea", "Análisis urbano parcela a parcela."]] },
            { h: "Software", rows: [["", "Rhinoceros, Grasshopper, Revit, QGIS, Blender, Unreal, TouchDesigner, Python, C#."]] },
            { h: "Idiomas", rows: [["", "Español nativo, inglés C1, alemán C1."]] },
          ]
        : [
            { h: "Experience", rows: [["2024–2026", "KEO International Consultants, Dubai. Concept design of high- and mid-rise buildings in Kuwait, the UAE and Saudi Arabia."], ["2023–2024", "WMA Architects, Barcelona. Consultancies for NEOM."]] },
            { h: "Education", rows: [["2023", "Master in Advanced Architecture, IAAC, Barcelona."], ["2021", "Architecture and Urbanism, PUCP, Lima."]] },
            { h: "Academic achievements", rows: [["2018", "PUCP–ETH Zürich workshop, “A Room for Archeologists and Kids”."], ["", "Mención sobresaliente (distinction)."], ["", "Academic Award of Excellence."]] },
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
        ["YouTube", "https://www.youtube.com/@seordezero"],
      ],
    },
    projectBack: es ? "Volver" : "Back",
    classic: es ? "Ver la web anterior" : "See the previous site",
  };
};

// Feral Taxonomy images, in reading order for its page.
export const feralImages = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => `/alternative/feral/${String(n).padStart(2, "0")}.jpg`);
