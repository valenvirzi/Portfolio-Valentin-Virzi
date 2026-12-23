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
    location: "Buenos Aires, Argentina · UTC−3 · Open to remote work",
    headings: {
      summary: "Professional Summary",
      skills: "Technical Skills",
      experience: "Professional Experience",
      projects: "Projects",
      education: "Education",
      languages: "Languages",
    },
    summary:
      "Frontend / Full-Stack Developer building production web apps with React, Next.js, TypeScript and PostgreSQL. Designed and shipped a mobile-first B2B ordering and delivery platform for an olive oil distributor, now in production, drawing on 7+ years in wholesale sales, account management and B2B logistics. AI-first workflow: using Claude Code agents with skills and MCP servers, spec-driven development and AI code review to accelerate delivery while owning architecture, UX and verification.",
    skills: [
      ["Frontend", "React, Next.js (App Router), TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap, Zustand, TanStack Router, Recharts, Vite, i18next"],
      ["AI-Assisted Development", "Claude Code (agents, subagents, skills, MCP servers), GitHub Copilot, ChatGPT, Gemini, v0 (UI prototyping), Nano Banana (AI image generation), prompt and context engineering, spec-driven development, AI code review"],
      ["Backend & Data", "Node.js, Express, REST APIs, PostgreSQL, MariaDB, SQL, JWT authentication, Java, Spring Boot"],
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
          "Replaced manual phone and chat order entry with a guided mobile ordering flow that sales reps complete during client visits.",
          "Modeled clients, orders and delivery status in PostgreSQL as a single source of truth, with role-based team login.",
          "Deployed a public demo on Vercel with seeded data and one-click role login for reviewers.",
        ],
      },
      {
        role: "Distribution Agent",
        org: "Truchas Buenos Aires (wholesale distributor)",
        dates: "Nov 2019 – Dec 2026",
        bullets: [
          "Planned and optimized daily B2B and B2C delivery routes and tracked deliveries end to end.",
          "Managed wholesale client accounts, credit balances and payment collections.",
          "Maintained reliable fulfillment and account service for high-volume wholesale clients.",
          "Identified the manual order-entry bottlenecks that later informed the Aceite de Oliva B2B platform.",
        ],
      },
    ],
    projects: [
      {
        name: "DevLife — IT Career Simulator",
        link: { label: "dev-life-sim.vercel.app", href: "https://dev-life-sim.vercel.app" },
        text: "Bilingual (EN/ES) browser roguelite about building a developer career. React + TypeScript PWA (installable, offline) with a pure weekly-loop engine and typed, versioned game state in Zustand, type-safe routing with TanStack Router, progression charts in Recharts and i18next internationalization. 38 random events, 26 perks, 6 minigames and 21 achievements, covered by 1,100+ Vitest tests. Built with Vite and Tailwind CSS.",
      },
      {
        name: "LoadUp — Plate Calculator & Workout Tracker",
        link: { label: "load-up-valentin-virzi.vercel.app", href: "https://load-up-valentin-virzi.vercel.app" },
        text: "React + TypeScript SPA that calculates the plate combination per side for any target weight and tracks lifting progress, with workout history persisted in the browser (Zustand + localStorage) and real-time charts. Built with Vite and Tailwind CSS.",
      }
    ],
    education: [
      { what: "Associate Degree in Web Development", where: "Universidad Nacional de La Matanza (UNLaM)", dates: "2024 – Present" },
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
    location: "Buenos Aires, Argentina · UTC−3 · Disponible para trabajo remoto",
    headings: {
      summary: "Perfil Profesional",
      skills: "Habilidades Técnicas",
      experience: "Experiencia Profesional",
      projects: "Proyectos",
      education: "Educación",
      languages: "Idiomas",
    },
    summary:
      "Desarrollador Frontend / Full-Stack enfocado en aplicaciones web en producción con React, Next.js, TypeScript y PostgreSQL. Diseñé y llevé a producción una plataforma B2B mobile-first de pedidos y gestión de entregas para una distribuidora de aceite de oliva, respaldada por más de 7 años de experiencia en ventas mayoristas, gestión de cuentas y logística B2B. Flujo de trabajo AI-first: uso agentes de Claude Code con skills y servidores MCP, spec-driven development y code review con IA para acelerar entregas, manteniendo el control de la arquitectura, la UX y la verificación.",
    skills: [
      ["Frontend", "React, Next.js (App Router), TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap, Zustand, TanStack Router, Recharts, Vite, i18next"],
      ["Desarrollo asistido por IA", "Claude Code (agentes, subagentes, skills, servidores MCP), GitHub Copilot, ChatGPT, Gemini, v0 (prototipado UI), Nano Banana (imágenes con IA), prompt y context engineering, spec-driven development, code review con IA"],
      ["Backend y datos", "Node.js, Express, APIs REST, PostgreSQL, MariaDB, SQL, autenticación con JWT, Java, Spring Boot"],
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
          "Reemplacé la carga manual de pedidos por teléfono y chat por un flujo guiado que los vendedores completan desde el celular durante la visita.",
          "Modelé clientes, pedidos y estado de entregas en PostgreSQL como única fuente de verdad, con acceso por roles para el equipo del cliente.",
          "Desplegué una demo pública en Vercel con datos de prueba y login por rol en un clic.",
        ],
      },
      {
        role: "Agente de Distribución",
        org: "Truchas Buenos Aires (distribuidora mayorista)",
        dates: "Nov 2019 – Dic 2026",
        bullets: [
          "Planifiqué y optimicé rutas diarias de entrega B2B y B2C, haciendo seguimiento integral hasta la entrega.",
          "Administré cuentas corrientes, saldos y cobranzas de clientes mayoristas.",
          "Atendí cuentas mayoristas de gran volumen, manteniendo el cumplimiento y la calidad del servicio.",
          "Identifiqué los cuellos de botella de la carga manual de pedidos que dieron origen a la plataforma de Aceite de Oliva.",
        ],
      },
    ],
    projects: [
      {
        name: "DevLife — Simulador de carrera IT",
        link: { label: "dev-life-sim.vercel.app", href: "https://dev-life-sim.vercel.app" },
        text: "Roguelite web bilingüe (EN/ES) sobre construir una carrera como developer. PWA en React + TypeScript (instalable y offline) con un motor de bucle semanal puro y estado del juego tipado y versionado en Zustand, rutas type-safe con TanStack Router, gráficos de progreso con Recharts e internacionalización con i18next. 38 eventos aleatorios, 26 perks, 6 minijuegos y 21 logros, cubiertos por más de 1.100 tests en Vitest. Desarrollado con Vite y Tailwind CSS.",
      },
      {
        name: "LoadUp — Calculadora de discos y seguimiento de entrenamientos",
        link: { label: "load-up-valentin-virzi.vercel.app", href: "https://load-up-valentin-virzi.vercel.app" },
        text: "SPA en React + TypeScript que calcula los discos por lado para cualquier peso objetivo y registra el progreso, con historial en el navegador (Zustand + localStorage) y gráficos en tiempo real. Desarrollada con Vite y Tailwind CSS.",
      }
    ],
    education: [
      { what: "Tecnicatura Universitaria en Desarrollo Web", where: "Universidad Nacional de La Matanza (UNLaM)", dates: "2024 – Actualidad" },
      { what: "Desarrollo Web Full-Stack", where: "Coderhouse", dates: "Mar 2023 – Nov 2025", detail: "Desarrollo Backend (2025) · React JS, JavaScript y Diseño Web (2023)" },
    ],
    languages: [
      { text: "Español (nativo)" },
      { text: "Inglés (C1; ", cert: "Cambridge First Certificate 2019, Grade B", after: ")" },
    ],
  },
};
