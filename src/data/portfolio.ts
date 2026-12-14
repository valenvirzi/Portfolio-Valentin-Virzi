/**
 * Single source of truth for the portfolio.
 *
 * - `site`      → links and identity shared by every language.
 * - `projects`  → featured case studies. Text fields hold `{ en, es }` pairs;
 *                 links and stack are shared.
 * - `stack`     → grouped skills (tech names are not translated).
 * - `content`   → all UI copy, one object per locale (`en`, `es`).
 *
 * To add a language: extend `locales`, then add a key to every `Localized`
 * field and to `content`. TypeScript will point at anything you missed.
 */

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

type Localized<T = string> = Record<Locale, T>;

/* ─────────────────────────── Identity & links ─────────────────────────── */

export const site = {
  name: "Valentín Virzi",
  wordmark: "valentin.virzi",
  url: "https://valentin-virzi.vercel.app",
  location: "Buenos Aires, Argentina",
  email: "v.virzi@hotmail.com",
  github: "https://github.com/valenvirzi",
  githubHandle: "valenvirzi",
  linkedin: "https://www.linkedin.com/in/valentin-virzi/",
  /** Put a PDF in /public (e.g. /cv/valentin-virzi-en.pdf) to self-host it. */
  cv: {
    en: "https://drive.google.com/file/d/1qr30gxkmzNNj03SeGhQWIzWkxsejyweY/view?usp=sharing",
    es: "https://drive.google.com/file/d/1qr30gxkmzNNj03SeGhQWIzWkxsejyweY/view?usp=sharing",
  } satisfies Localized,
} as const;

/* ─────────────────────────────── Projects ─────────────────────────────── */

export type Project = {
  id: string;
  title: string;
  /** Shown in the fake browser address bar. */
  domain: string;
  /** Optional screenshot in /public (16:10, ~1600×1000, .webp). */
  image?: string;
  /** Optional phone screenshot (390×844 @2–3x, .webp). Shown overlapping the browser frame on wide cards. */
  mobileImage?: string;
  featured?: boolean;
  liveUrl?: string;
  /** Leave undefined for private repos — the card says so instead. */
  sourceUrl?: string;
  /** The real deployment, when `liveUrl` is a public demo of it. The "In production" badge links here. */
  productionUrl?: string;
  stack: string[];
  role: Localized;
  summary: Localized;
  problem: Localized;
  solution: Localized<string[]>;
};

export const projects: Project[] = [
  {
    id: "aceite-b2b",
    title: "Aceite de Oliva — B2B Ordering",
    domain: "taking-buy-orders-app.vercel.app",
    // Screenshots come from a local seeded copy — test data only, no real customers or prices.
    image: "/projects/aceite-b2b.webp",
    mobileImage: "/projects/aceite-b2b-mobile.webp",
    featured: true,
    // Public demo: one-click role login, fake data, resets nightly. Production is login-only.
    liveUrl: "https://taking-buy-orders-app.vercel.app",
    productionUrl: "https://pedidos.aceiteoliva.com.ar",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    role: {
      en: "Client project · Full-stack",
      es: "Proyecto para cliente · Full-stack",
    },
    summary: {
      en: "Mobile-first wholesale ordering and delivery management for an olive oil distributor.",
      es: "Pedidos mayoristas y gestión de entregas, mobile-first, para una distribuidora de aceite de oliva.",
    },
    problem: {
      en: "Orders from supermarkets and distributors arrived by phone and chat, then were re-typed by hand — slow, error-prone and hard to track in the field.",
      es: "Los pedidos de supermercados y distribuidores llegaban por teléfono y chat y se volvían a cargar a mano: lento, propenso a errores y difícil de seguir en la calle.",
    },
    solution: {
      en: [
        "Guided ordering flow sized for phones, so sales reps can place an order mid-visit.",
        "Single PostgreSQL-backed source of truth for clients, orders and delivery status.",
        "Built from six years of first-hand experience running these exact wholesale routes.",
      ],
      es: [
        "Flujo de pedido guiado pensado para el celular, para cargar pedidos durante la visita.",
        "Una única fuente de verdad en PostgreSQL para clientes, pedidos y estado de entregas.",
        "Diseñado a partir de seis años de experiencia directa en estas mismas rutas mayoristas.",
      ],
    },
  },
  {
    id: "devlife",
    title: "DevLife — IT Career Simulator",
    domain: "dev-life-sim.vercel.app",
    image: "/projects/devlife.webp",
    liveUrl: "https://dev-life-sim.vercel.app",
    stack: ["React", "TypeScript", "TanStack Router", "Zustand", "Recharts", "i18next"],
    role: { en: "Browser game · Frontend", es: "Juego web · Frontend" },
    summary: {
      en: "A bilingual browser game where you grow a career in tech, one decision at a time.",
      es: "Un juego web bilingüe donde construís una carrera en IT, decisión por decisión.",
    },
    problem: {
      en: "Simulation games pile up interdependent state — stats, events, time — that gets messy fast in UI code.",
      es: "Los simuladores acumulan estado interdependiente — stats, eventos, tiempo — que se desordena rápido en la UI.",
    },
    solution: {
      en: [
        "Typed, centralized game state separated from rendering.",
        "Progression charts with Recharts and type-safe routes with TanStack Router.",
        "Full EN/ES support with i18next.",
      ],
      es: [
        "Estado del juego tipado y centralizado, separado del render.",
        "Gráficos de progreso con Recharts y rutas type-safe con TanStack Router.",
        "Soporte completo EN/ES con i18next.",
      ],
    },
  },
  {
    id: "loadup",
    title: "LoadUp — Plate Calculator",
    domain: "load-up-valentin-virzi.vercel.app",
    image: "/projects/loadup.webp",
    liveUrl: "https://load-up-valentin-virzi.vercel.app",
    sourceUrl: "https://github.com/valenvirzi/Load-Up",
    stack: ["React", "TypeScript", "Zustand", "Tailwind CSS", "Vite"],
    role: { en: "Utility app · Frontend", es: "App utilitaria · Frontend" },
    summary: {
      en: "Barbell plate math and progressive-overload tracking, made instant.",
      es: "Cálculo de discos para la barra y seguimiento de sobrecarga progresiva, al instante.",
    },
    problem: {
      en: "Working out which plates to load mid-set is mental arithmetic nobody wants between sets.",
      es: "Calcular qué discos cargar entre series es aritmética mental que nadie quiere hacer.",
    },
    solution: {
      en: [
        "Visual plate breakdown per side for any target weight.",
        "Workout history persisted locally with Zustand — no account needed.",
      ],
      es: [
        "Desglose visual de discos por lado para cualquier peso objetivo.",
        "Historial de entrenamientos persistido localmente con Zustand, sin cuenta.",
      ],
    },
  },
  {
    id: "hybrid-commerce",
    title: "Hybrid B2B / B2C Commerce",
    domain: "e-commerce-b2b-seafood.vercel.app",
    image: "/projects/hybrid-commerce.webp",
    liveUrl: "https://e-commerce-b2b-seafood.vercel.app",
    sourceUrl: "https://github.com/valenvirzi/e-commerce-b2b-seafood",
    stack: ["Next.js", "TypeScript", "Zustand", "Tailwind CSS"],
    role: { en: "Frontend · In progress", es: "Frontend · En desarrollo" },
    summary: {
      en: "A seafood storefront prototype where one catalog serves both retail and wholesale pricing.",
      es: "Prototipo de tienda de pescados y mariscos donde un solo catálogo sirve precios minoristas y mayoristas.",
    },
    problem: {
      en: "Small distributors often run two separate shops — one for the public, one for trade clients.",
      es: "Muchas distribuidoras manejan dos tiendas separadas: una para el público y otra para mayoristas.",
    },
    solution: {
      en: [
        "One typed catalog: each product carries a per-kilo retail price and a cheaper pack price, with the discount computed on the card.",
        "Cart state in Zustand; checkout and an inventory admin are next on the public roadmap.",
      ],
      es: [
        "Un catálogo tipado: cada producto tiene precio minorista por kilo y un precio por bulto más barato, con el descuento calculado en la tarjeta.",
        "Estado del carrito con Zustand; el checkout y un panel de inventario son los próximos pasos del roadmap público.",
      ],
    },
  },
];

/* ──────────────────────────────── Stack ──────────────────────────────── */

export type StackGroup = { id: string; label: Localized; items: string[] };

export const stack: StackGroup[] = [
  {
    id: "frontend",
    label: { en: "Frontend", es: "Frontend" },
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Zustand",
      "TanStack Router",
      "HTML / CSS",
    ],
  },
  {
    id: "backend",
    label: { en: "Backend & Data", es: "Backend y datos" },
    items: [
      "Node.js",
      "Express",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "MariaDB",
      "REST APIs",
      "SQL",
    ],
  },
  {
    id: "tools",
    label: { en: "Tools & Workflow", es: "Herramientas" },
    items: ["Git", "GitHub", "Vercel", "Figma", "Jira", "i18next"],
  },
];

/* ───────────────────────────────── Copy ──────────────────────────────── */

type Content = {
  meta: { title: string; description: string; ogLocale: string };
  nav: { projects: string; stack: string; about: string; contact: string; cv: string };
  a11y: {
    skip: string;
    switchLang: string;
    themeToLight: string;
    themeToDark: string;
    primaryNav: string;
    backToTop: string;
  };
  hero: {
    status: string;
    role: string;
    lede: string;
    ctaProjects: string;
    ctaCv: string;
    copyEmail: string;
    copied: string;
    location: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    intro: string;
    problem: string;
    solution: string;
    live: string;
    source: string;
    privateRepo: string;
    featured: string;
    more: string;
  };
  stack: { eyebrow: string; title: string; intro: string };
  about: {
    eyebrow: string;
    title: string;
    body: string[];
    timelineLabel: string;
    timeline: { when: string; what: string; where: string }[];
  };
  contact: { eyebrow: string; title: string; body: string; email: string; rights: string };
};

export const content: Record<Locale, Content> = {
  en: {
    meta: {
      title: "Valentín Virzi — Full-Stack & Frontend Web Developer",
      description:
        "Full-stack and frontend developer in Buenos Aires building practical web apps with React, Next.js, TypeScript and PostgreSQL. Open to frontend and full-stack roles.",
      ogLocale: "en_US",
    },
    nav: { projects: "Projects", stack: "Stack", about: "About", contact: "Contact", cv: "Resume" },
    a11y: {
      skip: "Skip to content",
      switchLang: "Ver en español",
      themeToLight: "Switch to light theme",
      themeToDark: "Switch to dark theme",
      primaryNav: "Primary",
      backToTop: "Back to top",
    },
    hero: {
      status: "Available for Frontend & Full-Stack roles",
      role: "Full-Stack & Frontend Web Developer",
      lede: "I build practical, user-focused web applications with React, Next.js, TypeScript and PostgreSQL — pairing clean frontend craft with six years of real-world B2B business experience.",
      ctaProjects: "View projects",
      ctaCv: "Download CV",
      copyEmail: "Copy email",
      copied: "Email copied to clipboard",
      location: "Buenos Aires, AR · UTC−3 · Remote-friendly",
    },
    projects: {
      eyebrow: "01 — Projects",
      title: "Selected work",
      intro: "Real problems, shipped. Each one started with a workflow that was slower or harder than it needed to be.",
      problem: "Problem",
      solution: "Solution",
      live: "Live demo",
      source: "Source",
      privateRepo: "Private repo",
      featured: "In production",
      more: "More on GitHub",
    },
    stack: {
      eyebrow: "02 — Stack",
      title: "Tools I work with",
      intro: "Comfortable across the stack, strongest on the frontend.",
    },
    about: {
      eyebrow: "03 — About",
      title: "From wholesale routes to web apps",
      body: [
        "I'm studying for the Web Developer degree at Universidad Nacional de La Matanza (UNLaM), backed by a full-stack specialization at Coderhouse.",
        "Before software, I spent 6+ years in wholesale sales, account management and B2B logistics. That's where I learned to own outcomes, talk to clients, and spot the operational bottlenecks that good software should remove — which is exactly what I build for now.",
      ],
      timelineLabel: "Education & credentials",
      timeline: [
        { when: "2024 — Now", what: "Web Developer Degree", where: "Universidad Nacional de La Matanza (UNLaM)" },
        { when: "2023 — 2025", what: "Full-Stack Web Development", where: "Coderhouse · React, JavaScript, Backend" },
        { when: "Languages", what: "Spanish (native) · English (C1/B2)", where: "Cambridge First Certificate (FCE)" },
      ],
    },
    contact: {
      eyebrow: "04 — Contact",
      title: "Looking for a junior frontend or full-stack developer who ships?",
      body: "I reply within a day. Email is fastest; LinkedIn works too.",
      email: "Send an email",
      rights: "Built with Next.js & Tailwind CSS.",
    },
  },

  es: {
    meta: {
      title: "Valentín Virzi — Desarrollador Web Full-Stack & Frontend",
      description:
        "Desarrollador full-stack y frontend en Buenos Aires. Construyo aplicaciones web prácticas con React, Next.js, TypeScript y PostgreSQL. Disponible para roles frontend y full-stack.",
      ogLocale: "es_AR",
    },
    nav: { projects: "Proyectos", stack: "Stack", about: "Sobre mí", contact: "Contacto", cv: "CV" },
    a11y: {
      skip: "Saltar al contenido",
      switchLang: "View in English",
      themeToLight: "Cambiar a tema claro",
      themeToDark: "Cambiar a tema oscuro",
      primaryNav: "Principal",
      backToTop: "Volver arriba",
    },
    hero: {
      status: "Disponible para roles Frontend y Full-Stack",
      role: "Desarrollador Web Full-Stack & Frontend",
      lede: "Construyo aplicaciones web prácticas y centradas en el usuario con React, Next.js, TypeScript y PostgreSQL — combinando un frontend prolijo con seis años de experiencia real en negocios B2B.",
      ctaProjects: "Ver proyectos",
      ctaCv: "Descargar CV",
      copyEmail: "Copiar email",
      copied: "Email copiado al portapapeles",
      location: "Buenos Aires, AR · UTC−3 · Trabajo remoto",
    },
    projects: {
      eyebrow: "01 — Proyectos",
      title: "Trabajos seleccionados",
      intro: "Problemas reales, resueltos y publicados. Cada uno empezó con un proceso más lento o difícil de lo necesario.",
      problem: "Problema",
      solution: "Solución",
      live: "Ver demo",
      source: "Código",
      privateRepo: "Repo privado",
      featured: "En producción",
      more: "Más en GitHub",
    },
    stack: {
      eyebrow: "02 — Stack",
      title: "Herramientas que uso",
      intro: "Me muevo en todo el stack, con foco fuerte en el frontend.",
    },
    about: {
      eyebrow: "03 — Sobre mí",
      title: "De las rutas mayoristas a las apps web",
      body: [
        "Estoy cursando la Tecnicatura Universitaria en Desarrollo Web en la Universidad Nacional de La Matanza (UNLaM), complementada con una especialización full-stack en Coderhouse.",
        "Antes del software trabajé más de 6 años en ventas mayoristas, gestión de cuentas y logística B2B. Ahí aprendí a hacerme cargo de los resultados, a hablar con clientes y a detectar los cuellos de botella operativos que el buen software debería eliminar — que es justamente lo que construyo hoy.",
      ],
      timelineLabel: "Formación y certificaciones",
      timeline: [
        { when: "2024 — Hoy", what: "Tecnicatura Universitaria en Desarrollo Web", where: "Universidad Nacional de La Matanza (UNLaM)" },
        { when: "2023 — 2025", what: "Desarrollo Web Full-Stack", where: "Coderhouse · React, JavaScript, Backend" },
        { when: "Idiomas", what: "Español (nativo) · Inglés (C1/B2)", where: "Cambridge First Certificate (FCE)" },
      ],
    },
    contact: {
      eyebrow: "04 — Contacto",
      title: "¿Buscás un desarrollador frontend o full-stack junior que entregue?",
      body: "Respondo en menos de un día. El email es lo más rápido; LinkedIn también funciona.",
      email: "Enviar un email",
      rights: "Hecho con Next.js y Tailwind CSS.",
    },
  },
};

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const t = <T>(field: Localized<T>, locale: Locale): T => field[locale];
