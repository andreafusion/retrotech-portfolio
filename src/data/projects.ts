// /src/data/projects.ts
// Fuente de verdad de proyectos. Sin lógica, solo datos.
// Añade/edita proyectos aquí — el deck los consume automáticamente.

export interface Project {
  id: string;
  title: string;
  tagline: string;
  stack: string[];
  bullets: [string, string, string]; // exactamente 3
  result: string;
  url?: string;
  /** Gradiente CSS para el fondo reactivo de la escena */
  gradient: string;
}

export const PROJECTS: Project[] = [
  {
    id: "alpha",
    title: "Proyecto Alpha",
    tagline: "E-commerce mobile-first con checkout optimizado",
    stack: ["Astro", "TypeScript", "CSS"],
    bullets: [
      "Arquitectura de islas: solo 12kb JS en primera carga",
      "Checkout en 3 pasos con validación inline en tiempo real",
      "Integración con pasarela de pagos sin redirección externa"
    ],
    result: "↑ 40% conversión · ↓ 2.1s LCP · 98 Lighthouse",
    url: "https://example.com",
    gradient:
      "radial-gradient(ellipse 80% 60% at 20% 50%, rgba(255,179,71,0.08) 0%, transparent 70%)"
  },
  {
    id: "beta",
    title: "Proyecto Beta",
    tagline: "Dashboard analítica en tiempo real",
    stack: ["React", "TypeScript", "WebSockets"],
    bullets: [
      "Visualizaciones actualizadas a 30fps sin re-renders innecesarios",
      "Sistema de alertas con threshold configurables por usuario",
      "Exportación a PDF/CSV con formatos de empresa personalizados"
    ],
    result: "↓ 60% tiempo de análisis · 0 downtime en 18 meses",
    url: "https://example.com",
    gradient:
      "radial-gradient(ellipse 80% 60% at 80% 50%, rgba(0,229,255,0.07) 0%, transparent 70%)"
  },
  {
    id: "gamma",
    title: "Proyecto Gamma",
    tagline: "App de gestión interna para equipo distribuido",
    stack: ["Astro", "Supabase", "TypeScript"],
    bullets: [
      "Auth con roles granulares y auditoría de acciones",
      "Sistema de notificaciones push con Service Workers",
      "Modo offline con sincronización incremental al reconectar"
    ],
    result: "↑ 35% productividad · adoptado por 3 equipos",
    url: "https://example.com",
    gradient:
      "radial-gradient(ellipse 80% 60% at 50% 80%, rgba(255,45,120,0.07) 0%, transparent 70%)"
  },
  {
    id: "delta",
    title: "Proyecto Delta",
    tagline: "Web editorial con CMS headless y i18n",
    stack: ["Astro", "Contentful", "CSS"],
    bullets: [
      "SSG con revalidación incremental en < 30s tras edición",
      "Soporte i18n para 4 idiomas con rutas localizadas",
      "Core Web Vitals en verde en todos los mercados objetivo"
    ],
    result: "↑ 55% tráfico orgánico · 96 SEO Lighthouse",
    gradient:
      "radial-gradient(ellipse 80% 60% at 20% 80%, rgba(255,179,71,0.06) 0%, transparent 70%)"
  },
  {
    id: "epsilon",
    title: "Proyecto Epsilon",
    tagline: "Design system compartido entre 4 productos",
    stack: ["TypeScript", "Storybook", "CSS"],
    bullets: [
      "80+ componentes documentados con casos de uso y tokens",
      "Theming por CSS custom properties: dark/light/brand en runtime",
      "CI que previene regresiones visuales con screenshot diffs"
    ],
    result: "↓ 70% tiempo de desarrollo de UI en equipos adoptantes",
    gradient:
      "radial-gradient(ellipse 80% 60% at 80% 20%, rgba(0,229,255,0.06) 0%, transparent 70%)"
  },
  {
    id: "zeta",
    title: "Proyecto Zeta",
    tagline: "Micro-frontend de onboarding para SaaS B2B",
    stack: ["Astro", "TypeScript", "Motion One"],
    bullets: [
      "Flow guiado de 7 pasos con validación progresiva",
      "Animaciones de transición entre pasos < 200ms",
      "A/B test integrado: 2 variantes con métricas en tiempo real"
    ],
    result: "↑ 28% completion rate · ↓ 45% drop-off en paso 3",
    url: "https://example.com",
    gradient:
      "radial-gradient(ellipse 80% 60% at 50% 20%, rgba(255,45,120,0.06) 0%, transparent 70%)"
  }
] as const;
