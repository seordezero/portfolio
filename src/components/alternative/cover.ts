import type { Project } from "../../data/projects";
import { imageBase, sized } from "./site";

// Covers chosen for /alternative only; the original site keeps its own. Architecture and furniture: the v2 style
// (portfolio-sources/estilo/ESTILO.md), one thumb.jpg per project.
const styled = ["foldable-breakfast-table", "credenza-goz", "mueble-tv-rubio", "mesa-noche-escandon", "mesa-l-danelle",
  "fable-encastre", "fable-prog", "fable-consola", "fable-escuadra", "playa-del-sol", "la-bienvenida", "remodelacion-varea",
  "jiron-tumbes", "goya-58", "nuevo-amanecer", "areas-comunes-junin", "ampliacion-jochamowitz"];
const own: Record<string, string> = {
  mapea: "/alternative/projects/mapea/logo.svg",
  telar: "/alternative/projects/telar/logo.svg",
  "visor-goya": "/alternative/projects/visor-goya/logo.svg",
  "domingo-blues": "/alternative/projects/domingo-blues/thumb.jpg",
  "ecologias-de-la-madera": "/alternative/projects/ecologias-de-la-madera/thumb.jpg", // the map alone: plate 01 carries its legend and source below
  ...Object.fromEntries(styled.map((s) => [s, `/alternative/projects/${s}/thumb.jpg`])),
};

export const cover = (p: Project) =>
  sized(own[p.slug] ?? imageBase(p) + (p.images[(p.cover ?? 1) - 1] ?? p.images[0]).file, 640);
