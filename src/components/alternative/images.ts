// One existing image per plate: Feral Taxonomy (his Midjourney series) for instruments and services,
// his own projects for architecture. No drawn diagrams.
type Img = { src: string; caption: string };
const feral = (id: string): Img => ({ src: `/alternative/${id}.jpg`, caption: "Feral Taxonomy · Midjourney" });
const work = (slug: string, file: string, title: string, year: number): Img =>
  ({ src: `/images/${slug}/full/${file}`, caption: `${title}, ${year}` });

export const images: Record<string, Img> = {
  pongo: feral("pongo"),
  mapea: feral("mapea"),
  telar: feral("telar"),
  interiores: feral("interiores"),
  cursos: feral("cursos"),
  sesiones: feral("sesiones"),
  implantacion: feral("implantacion"),
  cabida: work("cph-mothership", "01.png", "CPH Mothership", 2023),
  reformas: work("jiron-tumbes", "01.png", "Jirón Tumbes", 2021),
  concursos: work("secciones-de-sonido", "01.png", "Secciones de Sonido", 2026),
  visualizacion: work("la-bienvenida", "01.png", "La Bienvenida", 2021),
};
