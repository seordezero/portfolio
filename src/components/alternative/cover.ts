import type { Project } from "../../data/projects";
import { imageBase, sized } from "./site";

// Covers chosen for /alternative only; the original site keeps its own.
const own: Record<string, string> = {
  mapea: "/alternative/projects/mapea/logo.svg",
  telar: "/alternative/projects/telar/logo.svg",
  "visor-goya": "/alternative/projects/visor-goya/logo.svg",
  "domingo-blues": "/alternative/projects/domingo-blues/thumb.jpg",
  "jiron-tumbes": "/images/jiron-tumbes/full/01.png",
};

export const cover = (p: Project) =>
  sized(own[p.slug] ?? imageBase(p) + (p.images[(p.cover ?? 1) - 1] ?? p.images[0]).file, 640);
