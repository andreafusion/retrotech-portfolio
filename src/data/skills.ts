// /src/data/skills.ts
// Fuente de verdad de los módulos de skills.
// Estructura plana — sin lógica, solo datos.

export interface SkillModule {
  id: string;
  icon: string;
  label: string;
  /** Chips que se muestran al expandir */
  chips: string[];
  /** Una línea de descripción al expandir */
  detail: string;
}

export const SKILLS: SkillModule[] = [
  {
    id: "astro",
    icon: "⬡",
    label: "Astro",
    chips: ["islands", "SSR/SSG", "zero-JS"],
    detail: "Arquitectura de islas: solo hidratas lo que necesita interacción."
  },
  {
    id: "typescript",
    icon: "◧",
    label: "TypeScript",
    chips: ["strict mode", "generics", "type guards"],
    detail: "Tipos estrictos desde el día 1. El compilador es el primer QA."
  },
  {
    id: "motion",
    icon: "◈",
    label: "UI Motion",
    chips: ["scroll scenes", "micro-FX", "CSS keyframes"],
    detail: "Animaciones que comunican, no que decoran. Transform/opacity only."
  },
  {
    id: "a11y",
    icon: "◉",
    label: "Accesibilidad",
    chips: ["WCAG 2.1 AA", "prefers-reduced-motion", "ARIA"],
    detail: "Accesible por defecto, no como afterthought."
  },
  {
    id: "performance",
    icon: "◫",
    label: "Performance",
    chips: ["Core Web Vitals", "lazy loading", "bundle audit"],
    detail: "LCP < 1.5s en móvil. Cada KB añadido se justifica."
  },
  {
    id: "ux-mobile",
    icon: "◪",
    label: "UX Mobile",
    chips: ["gestures", "haptics", "60fps", "safe areas"],
    detail: "Mobile-first real: probado en mano, no solo en DevTools."
  }
] as const;
