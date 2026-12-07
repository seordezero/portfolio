import type { Project } from "../../data/projects";
import { imageBase } from "./site";

// Covers chosen for /alternative only; the original site keeps its own.
const own: Record<string, string> = {
  "secciones-de-sonido": "/alternative/covers/secciones-de-sonido.jpg",
  algoritmia: "/alternative/covers/algoritmia.jpg",
  mapea: "/alternative/projects/mapea/logo.svg",
  telar: "/alternative/projects/telar/logo.svg",
  "visor-goya": "/alternative/projects/visor-goya/logo.svg",
  "jiron-tumbes": "/images/jiron-tumbes/full/01.png",
};

export const cover = (p: Project) =>
  own[p.slug] ?? imageBase(p) + (p.images[(p.cover ?? 1) - 1] ?? p.images[0]).file;
