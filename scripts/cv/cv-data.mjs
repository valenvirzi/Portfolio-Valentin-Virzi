// Single source for both CVs. Keep EN and ES in sync. No phone number here: it is injected
// at build time from CV_PHONE so the public repo never contains it.

export const shared = {
  name: "Valentín Virzi",
  email: "v.virzi@hotmail.com",
  links: [
    { label: "linkedin.com/in/valentin-virzi", href: "https://www.linkedin.com/in/valentin-virzi/" },
    { label: "github.com/valenvirzi", href: "https://github.com/valenvirzi" },
    { label: "valentin-virzi.vercel.app", href: "https://valentin-virzi.vercel.app" },
  ],
  fceCertificate: "https://drive.google.com/file/d/1FjKJgEM2m_mlG9ZJx5mduKFYpt4N1Q6E/view?usp=sharing",
};

const ACEITE_DATES = { en: "Oct 2026 – Dec 2026", es: "Oct 2026 – Dic 2026" };

export const cv = {
  en: {
    lang: "en",
    title: "Frontend / Full-Stack Developer",
    location: "Buenos Aires, Argentina · Open to remote work",
    headings: {
      summary: "Professional Summary",
      skills: "Technical Skills",
      experience: "Professional Experience",
      projects: "Projects",
      education: "Education",
      languages: "Languages",
    },
    summary:
      "Frontend / Full-Stack Developer building production web apps with React, Next.js and TypeScript. I designed and built a mobile-first B2B ordering and delivery platform for an olive oil distributor, now in production, drawing on 6+ years in wholesale distribution, client accounts and delivery logistics. I work AI-first: Claude Code agents with skills and MCP servers, spec-driven issues and AI code review speed up delivery, while I own the architecture, UX and verification.",
    skills: [
      ["Frontend", "React, Next.js (App Router), TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap, Zustand, TanStack Router, Vite, i18next"],
      ["AI-Assisted Development", "Claude Code (agents, subagents, skills, MCP servers), GitHub Copilot, ChatGPT, Gemini, v0 (UI prototyping), Nano Banana (AI image generation), prompt and context engineering, spec-driven development, AI code review"],
      ["Backend & Data", "Node.js, Express, REST APIs, PostgreSQL, SQL, JWT authentication, Java"],
      ["Practices", "Responsive and mobile-first design, web accessibility (WCAG), performance optimization, SEO, UX/UI principles, internationalization (i18n)"],
      ["Tools", "Git, GitHub, Vercel, Figma, Jira, Trello, Agile / Scrum"],
    ],
    experience: [
      {
        role: "Freelance Frontend / Full-Stack Developer",
        org: "Aceite de Oliva (olive oil distributor)",
        dates: ACEITE_DATES.en,
        link: { label: "Demo: taking-buy-orders-app.vercel.app", href: "https://taking-buy-orders-app.vercel.app" },
        bullets: [
          "Designed and built a mobile-first B2B ordering and delivery-management web app with Next.js (App Router), TypeScript, PostgreSQL and Tailwind CSS, now in production with the client.",
          "Replaced orders taken by phone and chat and re-typed by hand with a guided ordering flow that sales reps complete on their phones during client visits.",
          "Modeled clients, orders and delivery status in PostgreSQL as a single source of truth, with role-based login for the client's team.",
          "Shipped a public demo on Vercel with seeded data and one-click role login for reviewers.",
        ],
      },
      {
        role: "Distribution Agent",
        org: "Truchas Buenos Aires (wholesale distributor)",
        dates: "Nov 2019 – Mar 2026",
        bullets: [
          "Planned and optimized daily B2B and B2C delivery routes and tracked deliveries end to end.",
          "Managed client accounts, credit balances and payments for wholesale clients.",
          "Delivered consistently high service levels to large-volume clients.",
          "Saw first-hand the manual ordering bottlenecks that the Aceite de Oliva platform now removes.",
        ],
      },
    ],
    projects: [
      {
        name: "DevLife — IT Career Simulator",
        link: { label: "dev-life-sim.vercel.app", href: "https://dev-life-sim.vercel.app" },
        text: "Bilingual (EN/ES) browser simulation game about building a career in tech. React + TypeScript SPA with centralized, typed game state in Zustand, type-safe routing with TanStack Router, i18next internationalization, progress data visualization and a highscore leaderboard backed by a REST API. Built with Vite and Tailwind CSS.",
      },
      {
        name: "LoadUp — Plate Calculator & Workout Tracker",
        link: { label: "load-up-valentin-virzi.vercel.app", href: "https://load-up-valentin-virzi.vercel.app" },
        text: "React + TypeScript SPA that calculates the plate combination per side for any target weight and tracks lifting progress, with workout history persisted in the browser (Zustand + localStorage) and real-time charts. Built with Vite and Tailwind CSS.",
      }
    ],
    education: [
      { what: "Web Development Technician Degree", where: "Universidad Nacional de La Matanza (UNLaM)", dates: "2024 – Present" },
      { what: "Full-Stack Web Development", where: "Coderhouse", dates: "Mar 2023 – Nov 2025", detail: "Backend Development (2025) · React JS, JavaScript and Web Design (2023)" },
    ],
    languages: [
      { text: "Spanish (native)" },
      { text: "English (C1; ", cert: "Cambridge First Certificate 2019, Grade B", after: ")" },
    ],
  },

  es: {
    lang: "es",
    title: "Desarrollador Frontend / Full-Stack",
    location: "Buenos Aires, Argentina · Disponible para trabajo remoto",
    headings: {
      summary: "Perfil Profesional",
      skills: "Habilidades Técnicas",
      experience: "Experiencia Profesional",
      projects: "Proyectos",
      education: "Educación",
      languages: "Idiomas",
    },
    summary:
      "Desarrollador Frontend / Full-Stack que construye aplicaciones web en producción con React, Next.js y TypeScript. Diseñé y desarrollé una plataforma B2B mobile-first de pedidos y gestión de entregas para una distribuidora de aceite de oliva, hoy en producción, aprovechando más de 6 años de experiencia en distribución mayorista, cuentas de clientes y logística de entregas. Trabajo AI-first (agentes de Claude Code con skills y MCP, issues guiados por especificaciones y code review con IA) y me ocupo de la arquitectura, la UX y la verificación.",
    skills: [
      ["Frontend", "React, Next.js (App Router), TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap, Zustand, TanStack Router, Vite, i18next"],
      ["Desarrollo asistido por IA", "Claude Code (agentes, subagentes, skills, servidores MCP), GitHub Copilot, ChatGPT, Gemini, v0, Nano Banana (imágenes con IA), prompt y context engineering, spec-driven development, code review con IA"],
      ["Backend y datos", "Node.js, Express, APIs REST, PostgreSQL, SQL, autenticación con JWT, Java"],
      ["Prácticas", "Diseño responsivo y mobile-first, accesibilidad web (WCAG), optimización de rendimiento, SEO, principios de UX/UI, internacionalización (i18n)"],
      ["Herramientas", "Git, GitHub, Vercel, Figma, Jira, Trello, Agile / Scrum"],
    ],
    experience: [
      {
        role: "Desarrollador Frontend / Full-Stack Freelance",
        org: "Aceite de Oliva (distribuidora de aceite de oliva)",
        dates: ACEITE_DATES.es,
        link: { label: "Demo: taking-buy-orders-app.vercel.app", href: "https://taking-buy-orders-app.vercel.app" },
        bullets: [
          "Diseñé y desarrollé una aplicación web B2B mobile-first de pedidos y gestión de entregas con Next.js (App Router), TypeScript, PostgreSQL y Tailwind CSS, hoy en producción con el cliente.",
          "Reemplacé los pedidos por teléfono y chat, recargados a mano, por un flujo guiado que los vendedores completan desde el celular durante la visita.",
          "Modelé clientes, pedidos y estado de entregas en PostgreSQL como única fuente de verdad, con acceso por roles para el equipo del cliente.",
          "Publiqué una demo pública en Vercel con datos de prueba y login por rol en un clic.",
        ],
      },
      {
        role: "Agente de Distribución",
        org: "Truchas Buenos Aires (mayorista)",
        dates: "Nov 2019 – Mar 2026",
        bullets: [
          "Planificación y optimización de rutas de entrega diarias B2B y B2C, y seguimiento de entregas.",
          "Administración de cuentas corrientes, saldos y cobranzas de clientes mayoristas.",
          "Atención con alto nivel de servicio a clientes de gran volumen.",
          "Vi de primera mano los cuellos de botella de la carga manual de pedidos que hoy resuelve la plataforma de Aceite de Oliva.",
        ],
      },
    ],
    projects: [
      {
        name: "DevLife — Simulador de carrera IT",
        link: { label: "dev-life-sim.vercel.app", href: "https://dev-life-sim.vercel.app" },
        text: "Juego de simulación web bilingüe (inglés/español) sobre construir una carrera en tecnología. SPA en React + TypeScript con estado del juego centralizado y tipado en Zustand, rutas type-safe con TanStack Router, internacionalización con i18next, visualización de datos de progreso y tabla de puntajes conectada a una API REST. Hecho con Vite y Tailwind CSS.",
      },
      {
        name: "LoadUp — Calculadora de discos y seguimiento de entrenamientos",
        link: { label: "load-up-valentin-virzi.vercel.app", href: "https://load-up-valentin-virzi.vercel.app" },
        text: "SPA en React + TypeScript que calcula los discos por lado para cualquier peso objetivo y registra el progreso, con historial en el navegador (Zustand + localStorage) y gráficos en tiempo real. Vite y Tailwind CSS.",
      }
    ],
    education: [
      { what: "Tecnicatura en Desarrollo Web", where: "Universidad Nacional de La Matanza (UNLaM)", dates: "2024 – Actualidad" },
      { what: "Desarrollo Web Full-Stack", where: "Coderhouse", dates: "Mar 2023 – Nov 2025", detail: "Desarrollo Backend (2025) · React JS, JavaScript y Diseño Web (2023)" },
    ],
    languages: [
      { text: "Español (nativo)" },
      { text: "Inglés (C1; ", cert: "Cambridge First Certificate 2019, Grade B", after: ")" },
    ],
  },
};
