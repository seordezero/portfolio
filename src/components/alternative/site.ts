// All text and structure of /alternative, in Spanish and English.
import { projects, type Project } from "../../data/projects";

export type Lang = "es" | "en";
export const MAIL = "seordezero@gmail.com";

export const tabs = ["arch", "tools", "furniture", "research", "cv", "contact"] as const;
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
  "nuevo-amanecer": false,
  "areas-comunes-junin": false,
  "ampliacion-jochamowitz": true,
};

// Projects that live only in /alternative: images in public/alternative/projects/<slug>/.
type Extra = Project & { base: string };
const extra = (slug: string, n: number, d: Omit<Project, "slug" | "images" | "cover" | "link" | "square" | "backdrop" | "ink" | "inkBackdrop" | "collaborators"> & { collaborators?: string[] }): Extra => ({
  slug, cover: 1, link: "", square: "", backdrop: "", ink: "", inkBackdrop: "", collaborators: [], ...d,
  base: `/alternative/projects/${slug}/`,
  images: Array.from({ length: n }, (_, i) => ({ file: `${String(i + 1).padStart(2, "0")}.jpg`, title: "", desc: "" })),
});
// Render videos: vNN.mp4 beside its poster frame vNN.jpg, after the images.
const withVideos = <E extends Extra>(e: E, n: number): E => ({ ...e, images: [...e.images,
  ...Array.from({ length: n }, (_, i) => { const v = `v${String(i + 1).padStart(2, "0")}`; return { file: `${v}.mp4`, type: "video" as const, poster: `${v}.jpg`, title: "Vídeo", desc: "" }; })] });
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
    body: [{ type: "p", text: "Remodelación de un departamento para Airbnb en el corazón de Barranco: distribución, mobiliario a medida y planos de detalle." }],
  }),
  { ...extra("goya-58", 5, {
    title: "Reforma Goya 58", subtitle: "vivienda, Madrid", year: 2026, category: "Architecture",
    body: [{ type: "p", text: "Reforma integral de una vivienda en Madrid: salón, comedor, despacho, dormitorio y entrada, con su mobiliario y su presupuesto." }],
  }), cover: 6 },
  withVideos(extra("nuevo-amanecer", 5, {
    title: "Nuevo Amanecer", subtitle: "condominio de casas de campo, Perú", year: 2023, category: "Architecture",
    body: [
      { type: "p", text: "Condominio de casas de campo para Hernando Del Prado: lotización, tres tipologías de vivienda de 84 a 187 m², portón de ingreso, piscina y zona común." },
      { type: "p", text: "Un recinto cerrado con calles arboladas entre casas de una planta, pensado para que el verde crezca dentro de un paisaje seco." },
    ],
  }), 2),
  extra("areas-comunes-junin", 6, {
    title: "Junín 249", subtitle: "lobbies y piscina de un edificio, Barranco, Lima", year: 2020, category: "Architecture", collaborators: ["Carolina Rivera"],
    body: [
      { type: "p", text: "Estudio previo para remodelar las áreas comunes de un edificio en Barranco: los dos lobbies y la terraza de la piscina." },
      { type: "p", text: "Del levantamiento y el modelo 3D del edificio al análisis del estado actual y una propuesta preliminar: nueva pérgola, revestimientos, mobiliario e iluminación." },
      { type: "p", text: "La pérgola es una fila de pórticos de madera con columnas en arco: las viguetas reparten el peso del techo sobre las vigas, y cada arco lo baja a su zapata." },
    ],
  }),
  extra("ampliacion-jochamowitz", 3, {
    title: "Ampliación Jochamowitz", subtitle: "dormitorio y terraza, Barranco, Lima", year: 2020, category: "Architecture",
    body: [
      { type: "p", text: "Techar parte del patio junto al dormitorio principal de un departamento para convertirlo en un gimnasio personal." },
      { type: "p", text: "El nuevo techo repite la laja del patio, el piso sigue el del dormitorio, la mampara existente cierra un lado y una nueva de hojas correderas abre el otro hacia el patio. Planos de arquitectura, presupuesto y cronograma." },
    ],
  }),
  extra("fable-encastre", 3, {
    title: "Encastre", subtitle: "escritorio, faBle", year: 2020, category: "Design", collaborators: ["Moisés Lázaro"],
    body: [{ type: "p", text: "Escritorio de faBle: tableros de madera cortados en CNC que se arman por encastre." }],
  }),
  extra("fable-prog", 4, {
    title: "Prog", subtitle: "estantería escalonada, faBle", year: 2020, category: "Design", collaborators: ["Moisés Lázaro"],
    body: [{ type: "p", text: "Estantería escalonada de faBle, de tableros cortados en CNC y armados por encastre." }],
  }),
  extra("fable-consola", 6, {
    title: "Consola", subtitle: "escritorio con repisa elevada, faBle", year: 2020, category: "Design", collaborators: ["Moisés Lázaro"],
    body: [{ type: "p", text: "Escritorio con una repisa elevada para la pantalla. Se arma por encastre." }],
  }),
  extra("fable-escuadra", 5, {
    title: "Escuadra", subtitle: "soporte elevador para laptop, faBle", year: 2020, category: "Design", collaborators: ["Moisés Lázaro"],
    body: [{ type: "p", text: "Soporte elevador para laptop pensado para la flexibilidad de uso, la ergonomía y la portabilidad. Una ligera inclinación sube la pantalla a una altura que mejora la postura. Sus piezas se encastran de tres maneras, también para sostener libros o tabletas." }],
  }),
  extra("ecologias-de-la-madera", 15, {
    title: "Ecologías de la madera", subtitle: "cartografía para un libro del BID, Uruguay", year: 2024, category: "Research",
    body: [
      { type: "p", text: "Mapas y diagramas para «Ecologías de la madera», un libro del BID sobre la construcción en madera en Uruguay, hecho por encargo de Mariano Gómez Luque." },
      { type: "p", text: "Del mundo al país: bosque nativo e incendios en Sudamérica, bosque plantado en Uruguay y las cadenas de la madera —celulosa, aserrío, industria y leña— trazadas desde el monte hasta la planta. Datos en QGIS, dibujo en Rhino, Grasshopper e Illustrator, y diagramas del ciclo de la madera y de sus actores." },
    ],
  }),
  extra("paradigmas-y-parametros", 5, {
    title: "Paradigmas y parámetros", subtitle: "el método de diseño frente a la inteligencia artificial, PUCP", year: 2020, category: "Research",
    body: [
      { type: "p", text: "Investigación para el Taller de Investigación de la FAU PUCP: cómo la inteligencia artificial, entre 2016 y 2019, pone en cuestión el método de diseño arquitectónico." },
      { type: "p", text: "Parte de seis proyectos —MaRS Office, Comata, Deep Learning Architect, ArchiGAN, Digital Grotesque II y Formal Maps— y de seis puntos críticos del método: linealidad, compresión, autoría, comunicación, estética y conocimiento. Cierra con unas constelaciones de los componentes de la arquitectura y una entrevista al artista Luis Enrique Zela Kourt." },
    ],
  }),
  { ...extra("domingo-blues", 6, {
    title: "Domingo Blues", subtitle: "", year: 2024, category: "Research",
    body: [
      { type: "p", text: "Revista colectiva sobre la dominguitis, escrita por amigos desde España, Latinoamérica, Estados Unidos, Alemania y China, cada uno en su idioma. Maqueté los números 0 y 1 y su edición digital." },
      { type: "p", text: "En el número 1 escribo «El domingo del arquitecto»: el oficio en su domingo, y la pregunta de si el espacio tiene que ser construido." },
    ],
  }), link: "https://domingoblues.com" },
  extra("mueble-tv-rubio", 3, {
    title: "Mueble de TV", subtitle: "para Toña Rubio y Héctor Maggi", year: 2021, category: "Design",
    body: [
      { type: "p", text: "Mueble de televisión a medida. Se ordena desde la altura media de la pantalla, a la altura de los ojos de quien está sentado." },
      { type: "p", text: "Los cajones esconden controles y equipos, las repisas guardan objetos con valor simbólico y una base larga recorre el muro para libros de gran formato, macetas, lámparas o equipos de sonido." },
    ],
  }),
  extra("mesa-noche-escandon", 5, {
    title: "Mesa de noche", subtitle: "para Valeria Escandón", year: 2020, category: "Design",
    body: [
      { type: "p", text: "Mesa de noche de 55 × 40 × 77 cm en triplay de 18 mm cortado en CNC: veintidós piezas que se arman por encastre, sin tornillos." },
      { type: "p", text: "Un cuerpo de laterales, fondo, base y tapa, dos cajones con sus correderas de madera y una repisa alta. La axonometría explotada muestra cada pieza en el orden en que se monta." },
    ],
  }),
  extra("mesa-l-danelle", 5, {
    title: "Mesa para un taller de cerámica", subtitle: "para Danelle", year: 2020, category: "Design",
    body: [
      { type: "p", text: "Mesa de trabajo para un taller de cerámica, en cachimbo rosa, madera peruana, con acabado mate de aceite Rubio Monocoat. Cada tramo mide 2,40 × 0,625 m y se arma en L contra dos muros." },
      { type: "p", text: "Tres pórticos de patas dobles, atados abajo por largueros, sostienen un tablero de cinco listones; todo se une con tornillos Spax. Diseño, planos, presupuesto y fabricación." },
    ],
  }),
  extra("credenza-goz", 6, {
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
const owned = [withVideos(own("la-bienvenida", 1), 2)];
export const allProjects: Project[] = [...projects.filter((p) => !owned.some((o) => o.slug === p.slug)), ...extras, ...owned, ...toolProjects];
export const imageBase = (p: Project) => (p as Extra).base ?? `/images/${p.slug}/full/`;
// The smaller copy scripts/build-sizes.mjs makes of an image (640 px for grids, 1400 px for project pages).
export const sized = (src: string, w: 640 | 1400 | 2000) => (/\.(jpe?g|png|webp)$/i.test(src) ? `/sized/${w}${src.replace(/\.\w+$/, ".webp")}` : src);

// English text for the projects written here in Spanish. Proper names keep their title (title null).
type EnText = { title?: string; subtitle: string; body: Project["body"] };
const enText: Record<string, EnText> = {
  "playa-del-sol": {"title": "Playa del Sol House", "subtitle": "renovation of a beach house, Asia, Lima", "body": [{"type": "p", "text": "Renovation of a beach house, from the 3D survey to the finished work: design proposal, furniture and landscaping, architectural and detail drawings."}, {"type": "p", "text": "The work covers the entrance structure, laundry, home office, living rooms, guest bedroom, stair, kitchen, dining room, terrace, pool and roof terrace, with its furniture and its roof."}]},
  "remodelacion-varea": {"title": "Varea Renovation", "subtitle": "apartment, Barranco, Lima", "body": [{"type": "p", "text": "Renovation of an Airbnb apartment in the heart of Barranco: layout, custom furniture and detail drawings."}]},
  "goya-58": {"title": "Goya 58 Renovation", "subtitle": "home, Madrid", "body": [{"type": "p", "text": "Full renovation of a home in Madrid: living room, dining room, study, bedroom and entrance, with its furniture and its budget."}]},
  "nuevo-amanecer": {"subtitle": "country house condominium, Peru", "body": [{"type": "p", "text": "Country house condominium for Hernando Del Prado: subdivision, three house types from 84 to 187 m², entrance gate, pool and common area."}, {"type": "p", "text": "A walled enclave with tree-lined streets between single-storey houses, meant for green to grow inside a dry landscape."}]},
  "areas-comunes-junin": {"subtitle": "lobbies and pool of an apartment building, Barranco, Lima", "body": [{"type": "p", "text": "Preliminary study to renovate the common areas of a building in Barranco: the two lobbies and the pool terrace."}, {"type": "p", "text": "From the survey and 3D model of the building to an analysis of its current state and a preliminary proposal: new pergola, finishes, furniture and lighting."}, {"type": "p", "text": "The pergola is a row of timber frames with arched columns: the joists spread the roof's weight onto the beams, and each arch carries it down to its footing."}]},
  "ampliacion-jochamowitz": {"title": "Jochamowitz Extension", "subtitle": "bedroom and terrace, Barranco, Lima", "body": [{"type": "p", "text": "Roofing part of the patio next to an apartment's main bedroom to turn it into a private gym."}, {"type": "p", "text": "The new roof repeats the patio's stone slab, the floor follows the bedroom's, the existing glass wall closes one side and a new sliding one opens the other onto the patio. Architectural drawings, budget and schedule."}]},
  "fable-encastre": {"subtitle": "desk, faBle", "body": [{"type": "p", "text": "A faBle desk: CNC-cut wooden boards that fit together without fixings."}]},
  "fable-prog": {"subtitle": "stepped shelving, faBle", "body": [{"type": "p", "text": "Stepped shelving by faBle, made of CNC-cut boards that slot together."}]},
  "fable-consola": {"subtitle": "desk with a raised shelf, faBle", "body": [{"type": "p", "text": "A desk with a raised shelf for the screen. It slots together."}]},
  "fable-escuadra": {"subtitle": "laptop stand, faBle", "body": [{"type": "p", "text": "A laptop stand designed for flexible use, ergonomics and portability. A slight tilt lifts the screen to a height that improves posture. Its pieces slot together in three ways, also to hold books or tablets."}]},
  "ecologias-de-la-madera": {"subtitle": "maps for an IDB book, Uruguay", "body": [{"type": "p", "text": "Maps and diagrams for «Ecologías de la madera», an IDB book on timber construction in Uruguay, commissioned by Mariano Gómez Luque."}, {"type": "p", "text": "From the world to the country: native forest and fires in South America, planted forest in Uruguay and the timber chains (pulp, sawmilling, industry and firewood) traced from the forest to the plant. Data in QGIS, drawing in Rhino, Grasshopper and Illustrator, and diagrams of the timber cycle and its actors."}]},
  "paradigmas-y-parametros": {"subtitle": "design method in the face of artificial intelligence, PUCP", "body": [{"type": "p", "text": "Research for the FAU PUCP Research Studio: how artificial intelligence, between 2016 and 2019, calls the architectural design method into question."}, {"type": "p", "text": "It starts from six projects (MaRS Office, Comata, Deep Learning Architect, ArchiGAN, Digital Grotesque II and Formal Maps) and six critical points of the method: linearity, compression, authorship, communication, aesthetics and knowledge. It closes with constellations of the components of architecture and an interview with the artist Luis Enrique Zela Kourt."}]},
  "domingo-blues": {"subtitle": "", "body": [{"type": "p", "text": "A collective magazine about Sunday blues, written by friends from Spain, Latin America, the United States, Germany and China, each in their own language. I laid out issues 0 and 1 and their digital edition."}, {"type": "p", "text": "In issue 1 I write «El domingo del arquitecto» (The architect's Sunday): the profession on its day off, and the question of whether space has to be built."}]},
  "mueble-tv-rubio": {"title": "TV Unit", "subtitle": "for Toña Rubio and Héctor Maggi", "body": [{"type": "p", "text": "A custom TV unit. It is set out from the middle of the screen, at the eye level of someone sitting down."}, {"type": "p", "text": "The drawers hide remotes and devices, the shelves hold objects of symbolic value, and a long base runs along the wall for large-format books, plants, lamps or speakers."}]},
  "mesa-noche-escandon": {"title": "Nightstand", "subtitle": "for Valeria Escandón", "body": [{"type": "p", "text": "A 55 × 40 × 77 cm nightstand in CNC-cut 18 mm plywood: twenty-two pieces that slot together, no screws."}, {"type": "p", "text": "A carcass of sides, back, base and top, two drawers on wooden runners and a raised shelf. The exploded axonometric shows every piece in the order it goes together."}]},
  "mesa-l-danelle": {"title": "Table for a Ceramics Studio", "subtitle": "for Danelle", "body": [{"type": "p", "text": "A work table for a ceramics studio, in pink cachimbo, a Peruvian hardwood, with a matte Rubio Monocoat oil finish. Each run is 2.40 × 0.625 m and they set out in an L against two walls."}, {"type": "p", "text": "Three frames of doubled legs, tied low by long stretchers, carry a top of five boards; everything is joined with Spax screws. Design, drawings, budget and fabrication."}]},
  "credenza-goz": {"subtitle": "wooden sideboard", "body": [{"type": "p", "text": "A wooden credenza designed for my father: studio photographs and fabrication drawings."}]},
  "mapea": {"subtitle": "plot-by-plot urban analysis", "body": [{"type": "p", "text": "A real estate investment tool with an urbanist's eye: it gives every plot in a district the same twelve values, from what the zoning says to the city around it."}, {"type": "p", "text": "One codebase for Barranco, in Lima, and Carabanchel, in Madrid, with four urban indices from 0 to 100 that mean the same in both. It includes a browser, a comparator, a massing study and an extension that pins listings for sale on the map."}]},
  "visor-goya": {"title": "Goya Viewer", "subtitle": "3D interior with its budget", "body": [{"type": "p", "text": "A web viewer for an interior and its furniture budget. The Rhino model is exported as it is and every item on the shopping sheet is a 3D object: you walk through the flat, step into each room and swap, hide or compare options while the total updates."}, {"type": "p", "text": "Made for the Goya 58 renovation: 49 items in six rooms, with doors, lamps and blinds that open and switch on. The client logs in with a password and their choices are saved on their device."}]},
  "telar": {"subtitle": "patterns for a textile piece", "body": [{"type": "p", "text": "A parametric generator for a work by Ale: four looms hung on a fixed rhombus grid whose colours, together, draw a figure. Apart, the figure disappears."}, {"type": "p", "text": "The figure is drawn by hand or by points and the tool assigns colours rhombus by rhombus, with noise, porosity and grain so the weave does not look printed. Designs are saved online and exported for weaving."}]},
  "pongo": {"subtitle": "plugin for Rhino and Grasshopper", "body": [{"type": "p", "text": "Tools I kept rebuilding as clusters until compiling them made more sense. In Grasshopper, one tab with three panels: Audio turns a WAV into a curve or MIDI notes; Mesh rebuilds a mesh as a trimmed surface or splits it with a projected curve; Util sorts, centres and divides curves four ways."}, {"type": "p", "text": "In Rhino, one panel with three pages: Pamba saves states of a block, Pinta exports passes by layer with their ID colour and material, and Library gathers custom commands such as a parametric door. For Rhino 8 on Windows."}]},
};

// A project in the page's language: content projects carry their Spanish text in `es` (from project.es.txt);
// the projects written here in Spanish carry their English text in enText.
export const loc = <P extends Project>(p: P, lang: Lang): P =>
  lang === "es" ? (p.es ? { ...p, ...p.es } : p) : enText[p.slug] ? { ...p, ...enText[p.slug] } : p;

// Every list runs newest first; projects of the same year keep the order written here.
const bySlug = (slugs: string[]) =>
  slugs.map((s) => allProjects.find((p) => p.slug === s)!).filter(Boolean).sort((a, b) => b.year - a.year);

export const work = {
  research: bySlug(["secciones-de-sonido", "algoritmia", "cph-mothership", "ecologias-de-la-madera", "domingo-blues", "paradigmas-y-parametros"]),
  builtArch: bySlug(Object.keys(built).filter((s) => built[s])),
  unbuiltArch: bySlug(Object.keys(built).filter((s) => !built[s])),
  furniture: bySlug(["foldable-breakfast-table", "credenza-goz", "mueble-tv-rubio", "mesa-noche-escandon", "mesa-l-danelle", "fable-encastre", "fable-prog", "fable-consola", "fable-escuadra"]),
  tools: [...toolProjects].sort((a, b) => b.year - a.year),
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
      ? "Arquitecto, urbanista y diseñador computacional. Trabajo entre el proyecto de arquitectura, el análisis urbano y el desarrollo de herramientas de diseño."
      : "Architect, urbanist and computational designer. I work across architectural design, urban analysis and the development of design tools.",
    sections: es
      ? { research: "Investigación", arch: "Arquitectura", built: "Construida", unbuilt: "No construida", furniture: "Muebles", tools: "Herramientas" }
      : { research: "Research", arch: "Architecture", built: "Built", unbuilt: "Unbuilt", furniture: "Furniture", tools: "Tools" },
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

// Feral Taxonomy: every image published on @feral_taxonomy so far (Pongo posts excluded), newest first.
export const feralImages = Array.from({ length: 46 }, (_, i) => i + 1).map((n) => `/alternative/feral/${String(n).padStart(2, "0")}.jpg`);
