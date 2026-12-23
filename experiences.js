const experiences = [
  {
    id: "exp_7",
    company: "EPAM Neoris",
    logo: "./_media/empresas/neoris-epam-white.webp",
    position: "Sr. Frontend Developer (Multi-Client Portfolio)",
    period: { start: "2024-07-01", end: "2026-02-01" },
    location: "Bogotá, Distrito Capital, Colombia · Híbrido",
    description:
      "Engineered scalable frontend components for the Cemex Go App and Cemex OLS web platforms, enabling global B2B clients to purchase, track, modify, and manage multi-ton material orders across 50+ countries. Developed cross-platform features using Angular and Ionic, optimizing application performance with pixel-perfect UI.",
    keySkills: [
      "Angular",
      "Typescript",
      "Ionic",
      "CSS",
      "HTML",
      "JavaScript",
      "JSON",
    ],
    projects: [
      {
        id: "proj_101",
        name: "NorthStar Bluescope",
        client: null,
        logo: "./_media/empresas/northstar.webp",
        featured: true,
        showcase: true,
        description:
          "Arquitectura desde cero (greenfield) de la aplicación Sales Planning para optimizar la compra, planificación y logística de acero a gran escala, con UI pixel-perfect, micro-interacciones CSS avanzadas e integración en tiempo real con APIs REST .NET.",
        dates: { start: "2025-01-01", end: "2025-12-01" },
        mediaFolder: "./_media/projects/Sales-Plan",
        mediaFiles: [
          "./_media/projects/Sales-Plan/0o9999999999999999999999999999999.gif",
          "./_media/projects/Sales-Plan/Sales Plan App (1).mp4",
          "./_media/projects/Sales-Plan/Sales Plan App.mp4",
          "./_media/projects/Sales-Plan/featured.mp4",
          "./_media/projects/Sales-Plan/hybrid.gif",
        ],
        technologies: [
          "Typescript",
          "Angular 21",
          "CSS",
          "HTML",
          "Javascript",
          "JSON",
        ],
        atsEnrichment: {
          domain: "Manufacturing / Steel Supply Chain / B2B Planning",
          roleSignal: "Greenfield Frontend Architecture & Real-Time API Integration",
          publicContext: "BlueScope opera plantas y cadenas de suministro de acero a escala global con foco en estandarización y eficiencia operativa.",
          confirmedStackSignals: ["Angular", "TypeScript", "REST APIs", ".NET integration", "Design Systems / Micro-interactions"],
          atsKeywords: ["Angular", "TypeScript", "Greenfield Architecture", "Enterprise UI", "REST API", "Performance Optimization", "Agile"],
          interviewAngle: "Defiende decisiones de arquitectura desde cero, tipado estricto y desacoplamiento frente a APIs .NET."
        }
      },
      {
        id: "proj_102",
        name: "Cemex",
        client: null,
        logo: "./_media/empresas/cemex.webp",
        dates: { start: "2025-01-01", end: "2025-12-01" },
        description:
          "Desarrollo de componentes frontend escalables para Cemex Go App y Cemex OLS, permitiendo a clientes B2B en más de 50 países gestionar, rastrear y modificar órdenes de materiales de construcción en tiempo real.",
        mediaFolder: "./_media/projects/Cemex",
        mediaFiles: [
          "https://www.youtube-nocookie.com/embed/vh0vA3rpDCw?start=741",
        ],
        technologies: [
          "Typescript",
          "Angular 16",
          "CSS",
          "HTML",
          "Javascript",
          "JSON",
        ],
        atsEnrichment: {
          domain: "Construction Materials / Global B2B SaaS",
          roleSignal: "Multi-Region Enterprise Frontend & Order Tracking",
          publicContext: "Plataformas B2B de alto volumen transaccional y logística multinacional (50+ países).",
          confirmedStackSignals: ["Angular", "Ionic / Cross-platform context", "TypeScript", "B2B Workflows"],
          atsKeywords: ["Enterprise Angular", "B2B Platform", "Scalable UI", "Cross-Platform", "TypeScript", "CI/CD Collaboration"],
          interviewAngle: "Enfatiza resiliencia de UI, estados de órdenes en tiempo real y consistencia multi-país."
        }
      },
      {
        id: "proj_103",
        name: "Banco Pichincha",
        client: null,
        logo: "./_media/empresas/banco_pichincha_nuevo.webp",
        featured: true,
        dates: { start: "2025-01-01", end: "2025-12-01" },
        description:
          "Liderazgo frontend en 'BPOne', la plataforma CRM interna del banco en Ecuador para consulta de clientes naturales y jurídicos, integrando GraphQL, generación dinámica de reportes financieros en PDF y más del 90% de cobertura en pruebas con Jest.",
        mediaFolder: "./_media/projects/Pichincha",
        mediaFiles: [
          "./_media/projects/Pichincha/Pichincha Imp Datos Cliente.mp4",
        ],
        technologies: [
          "Typescript",
          "Angular 18",
          "CSS",
          "HTML",
          "Javascript",
          "JSON",
        ],
        atsEnrichment: {
          domain: "Fintech / Banking CRM",
          roleSignal: "Frontend Leadership, GraphQL & High Test Coverage",
          publicContext: "Banco Pichincha es uno de los referentes financieros de mayor escala en Ecuador.",
          confirmedStackSignals: ["Angular", "GraphQL", "Jest (>90% coverage)", "Dynamic PDF Reporting"],
          atsKeywords: ["Fintech", "Banking CRM", "Angular", "GraphQL", "Jest", "Unit Testing", "Financial Reporting", "TypeScript"],
          interviewAngle: "Destaca calidad de código, cobertura >90% en Jest y manejo seguro de datos de clientes."
        }
      },
    ],
  },
  {
    id: "exp_6",
    company: "Publicis Global Delivery (PGD)",
    logo: "./_media/empresas/pgd.webp",
    position: "Senior Frontend Engineer",
    period: { start: "2022-05-01", end: "2024-04-01" },
    location: "Bogotá, Distrito Capital, Colombia",
    description:
      "Frontend development for Digitas Health on accounts such as Gilead, Abbvie and Supernus. Handling of CMS such as Adobe Experience Manager (AEM) and Sitecore. Buddy Program and internal project support.",
    keySkills: ["AEM", "Sitecore", ".NET", "Razor", "SASS", "C#"],
    projects: [
      {
        id: "proj_201",
        name: "Veklury",
        client: "Gilead",
        logo: "./_media/empresas/gilead.webp",
        featured: true,
        url: "https://veklury.com",
        mediaFiles: ["./_media/projects/Veklury.mp4"],
        description:
          "Desarrollo desde cero del portal oficial del tratamiento antiviral Remdesivir de Gilead Sciences, cumpliendo con estrictos estándares regulatorios, de rendimiento y accesibilidad web (WCAG) del sector farmacéutico.",
        technologies: ["PHP", "CSS", "HTML", "Javascript", "Mysql"],
        atsEnrichment: {
          domain: "Pharma / Regulated Healthcare",
          roleSignal: "Greenfield Compliance, Accessibility (WCAG) & Performance",
          publicContext: "Portales farmacéuticos globales exigen estricta trazabilidad de contenido, accesibilidad y tiempos de carga.",
          confirmedStackSignals: ["WCAG Accessibility", "Semantic HTML/CSS", "PHP/MySQL"],
          atsKeywords: ["WCAG", "Accessibility", "A11y", "Healthcare Web", "Core Web Vitals", "Compliance", "Responsive UI"],
          interviewAngle: "Úsalo para demostrar rigor normativo y accesibilidad en industrias reguladas."
        }
      },
      {
        id: "proj_202",
        name: "Healthy Sexuals",
        client: "Gilead",
        mediaFiles: [
          "./_media/projects/healthysexual.webm",
          "./_media/projects/healthy sexuals.webp",
          "./_media/projects/healthy sexuals 2.webp"
        ],
        clientLogo: "./_media/empresas/gilead.webp",
        logo: "./_media/empresas/healthy-sexuals.webp",
        url: "https://healthysexuals.com",
        description:
          "Construcción integral desde cero de plataforma educativa y de concientización sobre salud sexual y prevención para Gilead Sciences, implementando componentes interactivos con .NET, Razor y Blazor, con animaciones y microinteracciones avanzadas hechas de forma manual con css.",
        technologies: ["Razor", ".NET", "CSS", "HTML", "Javascript"],
      },
      {
        id: "proj_203",
        name: "Rinvoq",
        client: "abbvie",
        clientLogo: "./_media/empresas/abbvie-logo-header.webp",
        logo: "./_media/empresas/rinvoq.webp",
        url: "https://rinvoqpr.com",
        description:
          "Implementación de nuevas funcionalidades y resolución de incidencias QA para el portal del medicamento inmunológico de AbbVie, gestionado sobre Adobe Experience Manager (AEM).",
        technologies: ["Adobe Experience Manager", "CSS", "HTML", "Javascript"],
      },
      {
        id: "proj_204",
        name: "Biktarvy",
        client: "Gilead",
        mediaFiles: ["./_media/projects/Biktarvy.webm"],
        clientLogo: "./_media/empresas/gilead.webp",
        logo: "./_media/empresas/biktarvy-logo.webp",
        url: "https://biktarvy.com",
        description:
          "Desarrollo y mantenimiento de componentes UI reutilizables y accesibles en AEM para el portal informativo de pacientes y profesionales de la salud del tratamiento antirretroviral de Gilead.",
        technologies: ["Adobe Experience Manager", "CSS", "HTML", "Javascript"],
      },
      {
        id: "proj_205",
        name: "Help Stop The Virus",
        client: "Gilead",
        clientLogo: "./_media/empresas/gilead.webp",
        logo: "./_media/empresas/stop_the_virus_logo.webp",
        url: "https://www.helpstopthevirus.com",
        description:
          "Plataforma informativa de Gilead enfocada en la educación y prevención del VIH, desarrollada con componentes modulares de alta fidelidad visual en Adobe Experience Manager.",
        technologies: ["Adobe Experience Manager", "CSS", "HTML", "Javascript"],
      },
      {
        id: "proj_206",
        name: "Skyrizi",
        client: "abbvie",
        clientLogo: "./_media/empresas/abbvie-logo-header.webp",
        url: "https://skyrizi.com",
        description:
          "Desarrollo frontend y soporte de componentes digitales en AEM para el tratamiento dermatológico e inmunológico de AbbVie, garantizando consistencia de marca y diseño responsivo.",
        technologies: ["Adobe Experience Manager", "CSS", "HTML", "Javascript"],
      },
      {
        id: "proj_207",
        name: "Venclexta",
        client: "abbvie",
        clientLogo: "./_media/empresas/abbvie-logo-header.webp",
        url: "https://venclexta.com",
        description:
          "Maquetación y desarrollo de experiencias web para el portal oncológico de AbbVie y Genentech, asegurando cumplimiento normativo y óptima experiencia de usuario.",
        technologies: ["Adobe Experience Manager", "CSS", "HTML", "Javascript"],
      },
      {
        id: "proj_208",
        name: "Crohn's and Colitis",
        client: "abbvie",
        clientLogo: "./_media/empresas/abbvie-logo-header.webp",
        logo: "./_media/empresas/crohns-and-colitis.webp",
        url: "https://crohnsandcolitis.com",
        description:
          "Portal de recursos y soporte para pacientes con enfermedades inflamatorias intestinales, construido con componentes dinámicos y accesibles sobre AEM.",
        technologies: ["Adobe Experience Manager", "CSS", "HTML", "Javascript"],
      },
      {
        id: "proj_209",
        name: "Eczema HQ",
        client: "abbvie",
        clientLogo: "./_media/empresas/abbvie-logo-header.webp",
        logo: "./_media/empresas/eczema-hq.webp",
        url: "https://eczemahq.com",
        description:
          "Sitio educativo interactivo sobre dermatitis atópica respaldado por AbbVie, enfocado en ofrecer información clara mediante interfaces limpias y responsivas.",
        technologies: ["Adobe Experience Manager", "CSS", "HTML", "Javascript"],
      },
      {
        id: "proj_210",
        name: "Supernus",
        client: null,
        logo: "./_media/empresas/supernus.webp",
        url: "https://supernus.com",
        description:
          "Desarrollo frontend y actualización de activos digitales corporativos para la biofarmacéutica especializada en el sistema nervioso central Supernus Pharmaceuticals.",
        technologies: ["Adobe Experience Manager", "CSS", "HTML", "Javascript"],
      },
      {
        id: "proj_211",
        name: "Apokyn",
        client: "Supernus",
        logo: "./_media/empresas/supernus.webp",
        url: "https://apokyn.com",
        description:
          "Mantenimiento y evolución de componentes web en AEM para el portal de tratamiento de episodios motores asociados a la enfermedad de Parkinson de Supernus.",
        technologies: ["Adobe Experience Manager", "CSS", "HTML", "Javascript"],
      },
    ],
  },
  {
    id: "exp_5",
    company: "BlackSip",
    logo: "./_media/empresas/logoBlacksip.webp",
    position: "Frontend Developer Specialist",
    period: { start: "2020-09-01", end: "2022-03-01" },
    location: "Bogotá, Distrito Capital, Colombia",
    description:
      "E-commerce development using Vtex Legacy and Vtex IO. SAP CDC Implementations, React, Webpack and Angular bundling. COPASST member. Focus on pixel-perfect alignment and 100% customer expectation fulfillment.",
    keySkills: ["VTEX IO", "VTEX Legacy", "React", "SAP CDC", "Webpack"],
    projects: [
      {
        id: "proj_301",
        name: "Glauser",
        url: "https://www.glauser.com.co/",
        mediaFiles: [
          "./_media/projects/Glauser.webm",
        ],
        client: null,
        logo: "./_media/empresas/Glauser.webp",
        description:
          "Desarrollo frontend pixel-perfect para el e-commerce de alta relojería y joyería de lujo en Colombia, optimizando la experiencia de compra digital.",
        technologies: [
          "Vtex Legacy",
          "AngularJS",
          "CSS",
          "HTML",
          "Javascript",
          "JSON",
        ],
      },
      {
        id: "proj_303",
        name: "Calzacosta",
        client: null,
        url: "https://www.calzacosta.com.co/",
        logo: "./_media/empresas/calzacosta.webp",
        description:
          "Desarrollo de funcionalidades y ajustes de interfaz para la tienda virtual de la reconocida cadena colombiana de calzado y marroquinería.",
        technologies: [
          "Vtex Legacy",
          "AngularJS",
          "CSS",
          "HTML",
          "Javascript",
          "JSON",
        ],
      },
      {
        id: "proj_304",
        name: "adidas Colombia",
        url: "https://www.adidas.com.co/",
        client: null,
        logo: "./_media/empresas/adidas.webp",
        description:
          "Soporte y desarrollo de componentes frontend sobre VTEX Legacy para la tienda oficial en línea de adidas en Colombia, asegurando altos estándares visuales y de rendimiento.",
        technologies: [
          "Vtex Legacy",
          "AngularJS",
          "CSS",
          "HTML",
          "Javascript",
          "JSON",
        ],
      },
      {
        id: "proj_305",
        name: "Vivanda",
        client: null,
        logo: "./_media/empresas/Vivanda.webp",
        url: "https://www.vivanda.com.pe/",
        description:
          "Desarrollo frontend para la cadena de supermercados premium de Perú, optimizando la navegación de catálogo y el proceso de checkout en VTEX.",
        technologies: [
          "Vtex Legacy",
          "AngularJS",
          "CSS",
          "HTML",
          "Javascript",
          "JSON",
        ],
      },
      {
        id: "proj_306",
        name: "Mic / LittleMIC",
        client: null,
        logo: "./_media/empresas/MIC.webp",
        url: "https://www.mic.com.co/",
        mediaFiles: ["./_media/projects/MIC-LITTLEMIC.mp4","./_media/projects/Mic-LittleMic/Mobile.webm"],
        description:
          "Construcción de ecommerce multimarca con microcomponentes en React sobre VTEX IO para la tienda multicanal de moda infantil y juvenil líder en Colombia.",
        technologies: [
          "Vtex IO",
          "React Microcomponents",
          "AngularJS",
          "CSS",
          "HTML",
          "Javascript",
          "JSON",
        ],
      },
      {
        id: "proj_308",
        name: "Movies",
        client: null,
        logo: "./_media/empresas/Movies-white.webp",
        url: "https://www.moviesshop.co/",
        mediaFiles: [
          "./_media/projects/Movies.mp4",
          "./_media/projects/moviesshop/featured.webm",
          "./_media/projects/moviesshop/mapa.webm",
        ],
        description:
          "Desarrollo e-commerce en VTEX IO con microcomponentes React para la marca de ropa urbana inspirada en licencias oficiales de cine, series y cultura pop.",
        technologies: [
          "Vtex IO",
          "React Microcomponents",
          "AngularJS",
          "CSS",
          "HTML",
          "Javascript",
          "JSON",
        ],
      },
      {
        id: "proj_309",
        name: "Farmacias Pasteur",
        client: null,
        url: "https://www.farmaciaspasteur.com.co/",
        logo: "./_media/empresas/farmacias-pasteur.webp",
        showcase: true,
        mediaFolder: "./_media/projects/Pasteur",
        mediaFiles: [
          "./_media/projects/Pasteur/Menu.png",
          "./_media/projects/Pasteur/featured.mp4",
          "./_media/projects/Pasteur/mapa.mp4",
          "./_media/projects/Pasteur/mobile.mp4",
        ],
        description:
          "Implementación de E-Commerce con arquitectura moderna low-code (json base pages) realizada con VTEX IO desde cero utilizando estilos propios y un conjunto de componentes custom realizados por nuestro equipo en React para una de las cadenas de droguerías y productos de salud más importantes de Colombia. Este proyecto se entregó en tiempo récord de 4 meses, cumpliendo con todos los requerimientos del cliente y superando las expectativas del cliente.",
        technologies: ["Vtex IO", "React Microcomponents"],
        atsEnrichment: {
          domain: "Retail / Pharmacy E-Commerce",
          roleSignal: "Composable Storefront & Fast Delivery (4 Months)",
          publicContext: "VTEX IO combina arquitectura composable/low-code, React, TypeScript y GraphQL sobre infraestructura escalable.",
          confirmedStackSignals: ["VTEX IO", "React", "JSON Storefront", "Custom Components"],
          atsKeywords: ["VTEX IO", "React", "E-Commerce Architecture", "Composable Commerce", "Design Systems", "Delivery"],
          interviewAngle: "Prueba de versatilidad en React + entrega bajo cronograma exigente en retail de salud."
        }
      },
      {
        id: "proj_310",
        name: "Pilatos",
        client: null,
        url: "https://pilatos.com.co/",
        clientLogo: "./_media/empresas/pilatos.webp",
        description:
          "Desarrollo de interfaz y componentes a medida en VTEX IO para el retail multimarca de moda urbana y denim.",
        technologies: [
          "Vtex IO",
          "React Microcomponents",
          "AngularJS",
          "CSS",
          "HTML",
          "Javascript",
          "JSON",
        ],
      },
      {
        id: "proj_312",
        name: "SAP CDC - Haceb",
        client: "Haceb",
        showcase: true,
        url: "https://www.haceb.com/",
        showcaseMedia: "./_media/projects/Haceb-SAP-CDC-integration.webm",
        logo: "./_media/empresas/Haceb.webp",
        description:
          "Integración de SAP Customer Data Cloud (Gigya) para la gestión centralizada de identidad, registro, inicio de sesión y consentimiento de datos de clientes en Haceb.",
        technologies: ["CDC", "Javascript", "GTM", "PHP", "MasterData"],
        atsEnrichment: {
          domain: "Identity & Access Management (CIAM) / Retail",
          roleSignal: "Customer Identity, Consent & Data Sync",
          publicContext: "SAP Customer Data Cloud (Gigya) centraliza registro, login, perfiles y consentimiento con sincronización en tiempo real.",
          confirmedStackSignals: ["SAP CDC / Gigya", "Consent Management", "GTM", "MasterData"],
          atsKeywords: ["CIAM", "Identity Management", "GDPR/Consent", "SAP CDC", "GTM", "Data Integration", "Security"],
          interviewAngle: "Diferenciador fuerte para vacantes enterprise que valoran identidad, privacidad y analítica."
        }
      },
    ],
  },
  {
    id: "exp_4",
    company: "Wunderman Thompson Colombia",
    logo: "./_media/empresas/wunderman.webp",
    position: "Front-end Developer",
    period: { start: "2019-09-01", end: "2020-09-01" },
    location: "Bogotá D.C., Colombia",
    description:
      "Frontend development and backend support for the creation of web apps using Angular CLI (1 to 8, RxJS), Webpack, PHP, Laravel and other technologies.",
    keySkills: ["Angular CLI", "RxJS", "Laravel", "Webpack"],
    projects: [
      {
        id: "proj_401",
        name: "adidas FasterThan",
        client: "adidas",
        mediaFiles: ["./_media/projects/fasterthan.webm"],
        logo: "./_media/empresas/adidas.webp",
        description:
          "Aplicación web interactiva de alto impacto visual desarrollada end-to-end para la campaña global de running de adidas.",
        technologies: ["Angular CLI", "RxJS", "Webpack", "PHP", "Laravel"],
      },
      {
        id: "proj_402",
        name: "adidas Playbook",
        client: "adidas",
        url: "https://adidasplaybook.com",
        logo: "./_media/empresas/adidas.webp",
        featured: true,
        showcase: true,
        mediaFolder: "./_media/projects/Playbook",
        mediaFiles: [
          "./_media/projects/Playbook/Adidas Playbook.png",
          "./_media/projects/Playbook/Playbook-mobile.mp4",
          "./_media/projects/Playbook/featured.mp4",
          "https://www.youtube-nocookie.com/embed/LfYq5Sw8eQg",
        ],
        description:
          "Plataforma intranet multilenguaje desarrollada desde cero con Angular, Laravel y JWT para la capacitación, gestión de sesiones y consulta de lineamientos de franquiciados y retailers de adidas en Latinoamérica.",
        technologies: ["Angular CLI", "RxJS", "Webpack", "PHP", "Laravel"],
        atsEnrichment: {
          domain: "Sports Retail / Internal Enablement Platform",
          roleSignal: "End-to-End Multilingual Portal & Auth (JWT)",
          publicContext: "Portales internos multilenguaje para franquicias y retailers requieren control de acceso, i18n y mantenimiento continuo.",
          confirmedStackSignals: ["Angular", "RxJS", "Laravel", "JWT", "i18n"],
          atsKeywords: ["Angular", "RxJS", "Laravel", "JWT Auth", "i18n", "Enterprise Portal", "Full-Stack"],
          interviewAngle: "Conecta tu etapa de agencia con ingeniería de producto y autenticación."
        }
      },
      {
        id: "proj_403",
        name: "adidas labpersonalización",
        client: "adidas",
        logo: "./_media/empresas/adidas.webp",
        description:
          "Experiencia web interactiva que permitía a los usuarios personalizar productos y prendas deportivas de adidas en tiempo real.",
        technologies: ["Angular CLI", "RxJS", "Webpack", "PHP", "Laravel"],
      },
      {
        id: "proj_404",
        name: "Universo adidas",
        client: "adidas",
        logo: "./_media/empresas/adidas.webp",
        description:
          "Ecosistema digital centralizado para campañas promocionales, activaciones de marca y fidelización de clientes de adidas.",
        technologies: ["Angular CLI", "RxJS", "Webpack", "PHP", "Laravel"],
      },
      {
        id: "proj_405",
        name: "Pulseboost",
        client: "adidas",
        logo: "./_media/empresas/adidas.webp",
        description:
          "Landing page interactiva y dinámica para el lanzamiento de la línea de calzado urbano Pulseboost HD de adidas.",
        technologies: ["Angular CLI", "RxJS", "Webpack", "PHP", "Laravel"],
      },
      {
        id: "proj_406",
        name: "Colombina",
        client: null,
        logo: "./_media/empresas/colombina.webp",
        description:
          "Desarrollo frontend y soporte backend en Laravel para experiencias digitales corporativas y promocionales de la multinacional colombiana de alimentos.",
        technologies: ["Angular CLI", "RxJS", "Webpack", "PHP", "Laravel"],
      },
      {
        id: "proj_407",
        name: "adidas Faro",
        client: "adidas",
        logo: "./_media/empresas/adidas.webp",
        url: "behance.net",
        description:
          "Plataforma web de inteligencia de negocio y visualización de métricas UX/UI diseñada para optimizar la toma de decisiones comerciales de adidas.",
        technologies: ["Angular CLI", "RxJS", "Webpack", "PHP", "Laravel"],
      },
      {
        id: "proj_408",
        name: "adidas Superstar",
        client: "adidas",
        
        mediaFolder: "./_media/projects/Superstar",
        mediaFiles: [
          "./_media/projects/Superstar/Superstars.mp4",
          "./_media/projects/Superstar/featured.mp4",
          "./_media/projects/Superstar/adidas-mailing.jpg"
        ],
        logo: "./_media/empresas/adidas.webp",
        description:
          "Experiencia web conmemorativa e interactiva desarrollada para celebrar el aniversario de la icónica silueta adidas Superstar.",
        technologies: ["Angular CLI", "RxJS", "Webpack", "PHP", "Laravel"],
      },
      {
        id: "proj_409",
        name: "Honda Motos",
        client: null,
        logo: "./_media/empresas/honda-motos.webp",
        description:
          "Optimización integral del portal web de Honda Motos en Colombia, logrando una reducción del 88% en el peso de recursos y tiempos de carga de estilos.",
        technologies: ["Angular CLI", "RxJS", "Webpack", "PHP", "Laravel"],
      },
      {
        id: "proj_410",
        name: "adidas Reebok Esis",
        client: "Reebok",
        logo: "./_media/empresas/reebok.webp",
        description:
          "Sistema web interno de gestión y soporte operativo para las líneas comerciales de adidas y Reebok.",
        technologies: ["Angular CLI", "RxJS", "Webpack", "PHP", "Laravel"],
      },
      {
        id: "proj_411",
        name: "adidas planner",
        client: "adidas",
        logo: "./_media/empresas/adidas.webp",
        description:
          "Herramienta web de planificación comercial y gestión de calendarios de lanzamientos para equipos internos y aliados de adidas.",
        technologies: ["Angular CLI", "RxJS", "Webpack", "PHP", "Laravel"],
      },
      {
        id: "proj_412",
        name: "adidas speedrunners",
        client: "adidas",
        logo: "./_media/empresas/adidas.webp",
        description:
          "Aplicación web gamificada y de registro para comunidades de corredores y retos deportivos impulsados por adidas.",
        technologies: ["Angular CLI", "RxJS", "Webpack", "PHP", "Laravel"],
      },
      {
        id: "proj_413",
        name: "UltraBoost",
        client: "adidas",
        logo: "./_media/empresas/adidas.webp",
        url: "behance.net",
        description:
          "Interfaz de lanzamiento de alto rendimiento con animaciones fluidas para presentar la tecnología espacial de las zapatillas adidas Ultraboost 20.",
        technologies: ["Angular CLI", "RxJS", "Webpack", "PHP", "Laravel"],
      },
      {
        id: "proj_414",
        name: "Universidad Sergio Arboleda",
        client: null,
        logo: "./_media/empresas/sergio-arboleda.webp",
        url: "sergioarboleda.edu.co",
        description:
          "Portal web institucional para la Universidad Sergio Arboleda.",
        technologies: ["Wordpress", "Custom Plugins", "SQL"],
      },
    ],
  },
  {
    id: "exp_3",
    company: "Zalemto Studios",
    logo: "./_media/empresas/logo-zalemto.webp",
    position: "Founder, Developer",
    period: { start: "2019-01-01", end: "2023-01-01" },
    location: "Bogotá D.C., Colombia · Híbrido",
    description:
      "Manager and developer. Customer acquisition, project planning, Wordpress plugins development, e-commerce creation, SAAS integration, and application innovation.",
    keySkills: ["Project Management", "WordPress Plugins", "SAAS Integration"],
    projects: [
      {
        id: "proj_501",
        name: "Ecoquim",
        client: null,
        logo: "./_media/empresas/ecoquim-LOGOTIPO.webp",
        description:
          "Diseño y desarrollo del portal corporativo y catálogo digital para empresa especializada en productos químicos industriales y ecológicos.",
        technologies: ["Wordpress", "PHP", "Javascript"],
      },
      {
        id: "proj_502",
        name: "HomeTech Colombia",
        client: null,
        logo: "./_media/empresas/LOGO-HTC.png.webp",
        url: "htcolombia.com",
        description:
          "Desarrollo web y creación de un plugin personalizado en WordPress (Product Editor) para agilizar la gestión masiva de inventario y productos de HomeTech Colombia.",
        technologies: ["Wordpress", "PHP", "Javascript"],
      },
      {
        id: "proj_503",
        name: "Ayuda en Acción Colombia",
        client: null,
        logo: "./_media/empresas/AEA-Imagotipo.webp",
        description:
          "Auditoría técnica, SEO y optimización de rendimiento web para el portal de la ONG internacional enfocada en la lucha contra la pobreza y la desigualdad.",
        technologies: ["Wordpress", "PHP", "Javascript"],
      },
      {
        id: "proj_504",
        name: "Fuego Entretenimiento",
        client: null,
        logo: "./_media/empresas/fuego.webp",
        description:
          "Diseño y desarrollo desde cero de plataforma e-commerce y boletería digital para la gestión y venta de eventos y espectáculos.",
        technologies: ["Wordpress", "PHP", "Javascript"],
      },
      {
        id: "proj_506",
        name: "Kumbre",
        client: null,
        clientLogo: "./_media/empresas/logo-kumbre.webp",
        description:
          "Creación de e-commerce, optimizado para velocidad de carga y posicionamiento en buscadores.",
        technologies: ["Wordpress", "PHP", "Javascript"],
      },
      {
        id: "proj_507",
        name: "NICE FOR ME",
        client: null,
        clientLogo: null,
        description:
          "Desarrollo integral de tienda en línea y experiencia de marca digital enfocada en el sector de moda y estilo de vida.",
        technologies: ["Wordpress", "PHP", "Javascript"],
      },
    ],
  },
  {
    id: "exp_2",
    company: "ToolCase",
    position: "Web Developer",
    period: { start: "2018-01-01", end: "2019-02-01" },
    location: "Bogotá D.C., Colombia",
    description:
      "Design and development of landing-pages, e-commerce, corporative webpages and web-apps as a fullstack developer, using Nodejs, Angular, Wordpress, PHP and others.",
    keySkills: ["NodeJS", "Angular", "Fullstack Development"],
    projects: [
      {
        id: "proj_601",
        name: "Cavelier Abogados",
        client: null,
        logo: "./_media/empresas/Cavelier.webp",
        description:
          "Desarrollo web corporativo para Cavelier Abogados, una de las firmas de propiedad intelectual y derecho empresarial más prestigiosas de Colombia.",
        technologies: ["Wordpress", "PHP", "Angular", "NodeJS"],
      },
      {
        id: "proj_602",
        name: "Avvio Modo Colombia",
        client: null,
        logo: "./_media/empresas/avvio.webp",
        mediaFiles: [
          "./_media/projects/Modo-Colombia/formulario.webp",
          "./_media/projects/avvio modo futbol.webm",
          "./_media/projects/Modo-Colombia/celular.webp",
          "./_media/projects/Modo-Colombia/formmobile.webp",
          "./_media/projects/Modo-Colombia/showcase.webm",
          "./_media/projects/Modo-Colombia/upload.webm",
        ],
        description:
          "Desarrollo fullstack de interfaz web y módulos interactivos para plataforma tecnológica de servicios digitales.",
        technologies: ["Wordpress", "PHP", "Angular", "NodeJS"],
      },
      {
        id: "proj_603",
        name: "Titularizadora Colombiana",
        client: null,
        logo: "./_media/empresas/titularizadora.webp",
        url: "titularizadora.com",
        description:
          "Implementación de landing page y consulta de información financiera para Titularizadora Colombiana, entidad clave del mercado hipotecario.",
        technologies: ["Wordpress", "PHP", "Angular", "NodeJS"],
      },
      {
        id: "proj_604",
        name: "Indyon Streaming Crowdfunding",
        client: null,
        logo: "./_media/empresas/indyon.webp",
        featured: true,
        url: "http://indyon.tv",
        technologies: ["Angular 6", "Typescript", "NodeJS", "Express", "MongoDB", "REST"],
        atsEnrichment: {
          domain: "Media / Crowdfunding SaaS",
          roleSignal: "Full-Stack MEAN Ownership, RBAC & Payments",
          publicContext: "Arquitectura integral con Angular, Node.js/Express y MongoDB más integraciones de video y pagos.",
          confirmedStackSignals: ["Angular", "Node.js", "Express", "MongoDB", "RBAC", "REST APIs"],
          atsKeywords: ["Full-Stack", "MEAN", "Node.js", "Express", "MongoDB", "RBAC", "Payment Integration", "REST"],
          interviewAngle: "Demuestra autonomía full-stack de punta a punta antes de tu etapa enterprise."
        }
      },
      {
        id: "proj_605",
        name: "Propiedad horizontal leads website",
        client: "Cliente Inmobiliario / PH",
        clientLogo: null,
        description:
          "Aplicación web y landing page de captación de leads especializada en soluciones administrativas para conjuntos residenciales y propiedad horizontal.",
        technologies: ["Wordpress", "PHP", "Angular", "NodeJS"],
      },
      {
        id: "proj_606",
        name: "ToolCase webpage",
        client: null,
        clientLogo: null,
        description:
          "Diseño y desarrollo del sitio web oficial de la agencia ToolCase, exhibiendo su portafolio de soluciones tecnológicas y desarrollo a medida.",
        technologies: ["Wordpress", "PHP", "Angular", "NodeJS"],
      },
      {
        id: "proj_607",
        name: "Tejidos Kemb'al",
        client: null,
        clientLogo: "./_media/empresas/kembal.webp",
        description:
          "E-commerce y vitrina cultural diseñada para promover y comercializar textiles artesanales tradicionales con proyección internacional.",
        technologies: ["Wordpress", "PHP", "Angular", "NodeJS"],
      },
    ],
  },
  {
    id: "exp_1",
    company: "SERO Taller Audiovisual",
    logo: "./_media/empresas/serotav.webp",
    position: "Web developer and photographer",
    period: { start: "2017-06-01", end: "2017-12-01" },
    location: "Bogotá D.C., Colombia",
    description:
      "Design and development of web pages, web-apps, hybrid apps. Photographer support for Canon Colombia.",
    keySkills: ["Web Development", "Photography"],
    projects: [
      {
        id: "proj_701",
        name: "Canon People Pro",
        client: "Canon Colombia",
        clientLogo: "./_media/empresas/canon.webp",
        url: "https://canon.com.co",
        description:
          "Desarrollo web y soporte fotográfico en activaciones presenciales de Canon Colombia, impartiendo clases rápidas de fotografía a peatones para concurso de marca.",
        technologies: ["Javascript", "HTML", "PHP", "MySQL"],
      },
      {
        id: "proj_702",
        name: "ABC Aeronáutico",
        client: null,
        clientLogo: null,
        description:
          "Desarrollo de portal informativo y directorio especializado para el sector de la aviación y servicios aeronáuticos.",
        technologies: ["Javascript", "HTML", "PHP", "MySQL"],
      },
      {
        id: "proj_704",
        name: "Pago Simple",
        client: null,
        clientLogo: null,
        description:
          "Desarrollo frontend y maquetación de interfaz web para plataforma de gestión de pagos y recaudos digitales.",
        technologies: ["Javascript", "HTML", "PHP", "MySQL"],
      },
      {
        id: "proj_705",
        name: "MercadoLibre Tu Carro",
        client: null,
        logo: "./_media/empresas/mercadolibre-tucarro.webp",
        description:
          "Producción fotográfica comercial y soporte digital para publicación de vehículos en la plataforma líder de clasificados automotrices.",
        technologies: ["Javascript", "HTML", "PHP", "MySQL"],
      },
      {
        id: "proj_707",
        name: "Colegio Pío X",
        client: null,
        clientLogo: "./_media/empresas/sanpiox.webp",
        description:
          "Diseño y desarrollo del portal web institucional para facilitar la comunicación académica y administrativa con estudiantes y padres de familia. Realización de fotografía y video de eventos y actividades escolares.",
        technologies: ["Javascript", "HTML", "PHP", "MySQL"],
      },
    ],
  },
  {
    id: "exp_0",
    company: "Laboratorios Merey Ltda",
    logo: "./_media/empresas/LogoMerey.webp",
    position: "Web Developer, coordinador de diseño, fotógrafo",
    period: { start: "2016-06-01", end: "2016-12-01" },
    location: "Bogotá, Distrito Capital, Colombia · Presencial",
    description:
      "Desarrollo de plataforma web informativa (diseño, frontend y backend). Fotografía de productos y de empleados. Estrategia en marketing digital (Presencia de marca, Analítica, Creación de contenido).",
    keySkills: ["Diseño gráfico", "Fotografía", "Marketing Analytics"],
    projects: [
      {
        id: "proj_801",
        name: "Plataforma Merey",
        client: "Merey",
        logo: "./_media/empresas/LogoMerey.webp",
        description:
          "Desarrollo web fullstack y tienda en línea para laboratorio cosmético y farmacéutico, complementado con fotografía de producto, carnetización, instalaciones y estrategia de marketing digital.",
        technologies: [
          "PHP",
          "HTML",
          "CSS",
          "Javascript",
          "Marketing Analytics",
        ],
      },
    ],
  },
];
