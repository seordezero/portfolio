import type { Project } from "../../data/projects";
export const cover = (p: Project) => {
  const img = p.images[(p.cover ?? 1) - 1] ?? p.images[0];
  return `/images/${p.slug}/full/${img.file}`;
};
