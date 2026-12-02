// Architecture plates show his own projects. Feral Taxonomy (his Midjourney series) lives in its own
// section and in the full-bleed interludes, never as an illustration of a tool.
type Img = { src: string; caption: string };
const work = (slug: string, file: string, title: string, year: number): Img =>
  ({ src: `/images/${slug}/full/${file}`, caption: `${title}, ${year}` });

export const images: Record<string, Img> = {
  cabida: work("cph-mothership", "01.png", "CPH Mothership", 2023),
  reformas: work("jiron-tumbes", "01.png", "Jirón Tumbes", 2021),
  concursos: work("secciones-de-sonido", "01.png", "Secciones de Sonido", 2026),
  visualizacion: work("la-bienvenida", "01.png", "La Bienvenida", 2021),
};

const feral = (n: number) => `/alternative/feral/${String(n).padStart(2, "0")}.jpg`;
// One interlude after the opening and after each family, in page order.
export const interludes = [8, 7, 11, 12].map(feral);
export const feralGrid = [3, 1, 10, 4, 7, 2, 12, 5, 9, 6, 11, 8].map(feral);
export const feralUrl = "https://www.instagram.com/feral_taxonomy/";
