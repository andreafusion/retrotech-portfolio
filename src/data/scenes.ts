// /src/data/scenes.ts
// Fuente de verdad de metadatos de escenas.
// Usada por: SceneScrollIndicator, index.astro.
// Las fases posteriores añadirán campos (accent, bgGradient, etc.) sin romper esto.

export interface SceneMeta {
  /** Coincide con el id del <section> en el DOM */
  id: string;
  /** Etiqueta corta para el indicador y aria-label */
  label: string;
  /** Número de orden visible (ej. "01") */
  order: string;
}

export const SCENES: SceneMeta[] = [
  { id: "scene-hero", label: "Portal", order: "01" },
  { id: "scene-skills", label: "Skills", order: "02" },
  { id: "scene-projects", label: "Proyectos", order: "03" },
  { id: "scene-about", label: "Quién soy", order: "04" },
  { id: "scene-bug", label: "Demo", order: "05" },
  { id: "scene-manifesto", label: "Manifiesto", order: "06" },
  { id: "scene-contact", label: "Contacto", order: "07" }
] as const;
