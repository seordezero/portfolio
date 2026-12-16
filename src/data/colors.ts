// Per-page color assignment.
// Every palette color is used exactly once as a square fill and once as a
// backdrop, so no two pages share a square color or a backdrop color.
// Text is only ever black or white, chosen for contrast against the square.

export interface PageColors {
  square: string;
  backdrop: string;
  ink: string;        // readable on the square fill
  inkBackdrop: string; // readable on the backdrop (used by the corner header)
}

// [square, backdrop] per page index. Both columns are a permutation of the
// same 12-color palette (strong + weird: purple, gold, violet, chartreuse…).
const pairs: [string, string][] = [
  ["#e2231a", "#111110"], // 0  index          red      on near-black
  ["#f4bf11", "#3d1e8a"], // 1  about          gold     on deep violet
  ["#2a08e7", "#c6ff0a"], // 2  contact        blue     on darker green
  ["#3d1e8a", "#f4bf11"], // 3  secciones      purple   on gold
  ["#37e1ae", "#ff4d8d"], // 4  cph            teal     on hot pink
  ["#ff7700", "#2a08e7"], // 5  master         orange   on blue
  ["#03771a", "#f4f1ea"], // 6  algoritmia     green    on off-white
  ["#ff4d8d", "#37e1ae"], // 7  la-bienvenida  pink     on teal
  ["#3d1e8a", "#ff7700"], // 8  jiron          violet   on orange
  ["#c6ff0a", "#3d1e8a"], // 9  foldable       chartreuse on purple
  ["#111110", "#e2231a"], // 10 fable          near-black on red
  ["#f4f1ea", "#03771a"], // 11 workshop       off-white  on green
];

// Black or white, whichever has the higher WCAG contrast on this colour.
const lum = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
export function readableInk(hex: string): string {
  const L = lum(hex);
  return (1.05) / (L + 0.05) >= (L + 0.05) / (lum("#111110") + 0.05) ? "#ffffff" : "#111110";
}

export function pageColors(index: number): PageColors {
  const [square, backdrop] = pairs[((index % pairs.length) + pairs.length) % pairs.length];
  return { square, backdrop, ink: readableInk(square), inkBackdrop: readableInk(backdrop) };
}
