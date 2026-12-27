// Todos los textos de la web en español. en.ts tiene la misma forma: si falta algo allí, `astro check` falla.

export type TimelineItem = {
  period?: string;
  title: string;
  place: string;
  description: string;
  highlights?: string[];
  current?: boolean;
};

export const es = {
  locale: 'es_ES',
  ogImage: '/og.png',
  description: 'Roberto López Barbarin, desarrollador backend .NET con experiencia en Azure, CI/CD e infraestructura como código.',

  nav: { label: 'Principal', about: 'Sobre mí', projects: 'Proyectos', blog: 'Blog', contact: 'Contacto', home: 'inicio' },
  // Anclas de la portada
  anchors: { projects: 'proyectos', experience: 'experiencia', about: 'sobre-mi', contact: 'contacto' },
  skip: 'Saltar al contenido',
  // Enlace a la otra versión de la página, escrito en el idioma de destino
  switchTo: { label: 'EN', title: 'Read this site in English' },
  footer: 'Hecho con Astro',

  hero: {
    title: 'Desarrollo APIs en .NET y las llevo a producción en Azure',
    tagline:
      'En el trabajo hago backend con C#, .NET y SQL Server. Por mi cuenta he montado Yuzuy, un monitor de APIs que ya está en producción en Azure y publicado en Google Play.',
    contact: 'Contactar',
    featured: 'Ver Yuzuy',
    available: 'Abierto a nuevas oportunidades',
    availableMeta: 'Backend · Azure · DevOps',
  },

  // Placa de especificación del hero
  specTitle: 'Ficha técnica',
  spec: [
    { key: 'Rol', value: 'Backend .NET' },
    { key: 'Stack', value: 'C# · .NET 10 · SQL Server' },
    { key: 'Cloud', value: 'Azure · Bicep · GitHub Actions' },
    { key: 'Desde', value: 'Oct 2024' },
    { key: 'Base', value: 'Burlada, Navarra' },
    { key: 'Idiomas', value: 'ES nativo · EN C1' },
  ],

  about: {
    title: 'Sobre mí',
    text: [
      'Llevo desde octubre de 2024 haciendo backend en C# y .NET con SQL Server en una pyme donde todo es on-premise. Somos un equipo pequeño, así que me toca llevar proyectos de principio a fin y tomar decisiones técnicas. También propuse meter Azure DevOps, y ahora cada entrega se compila y se valida en un pipeline.',
      'Como en el trabajo no toco la nube, Azure lo aprendo con proyectos propios. Con Yuzuy me ha tocado todo: el backend, la infraestructura en Bicep, la app móvil, pasar la revisión de Google Play y vigilar que la factura de Azure no se dispare. Flutter no es lo mío, pero necesitaba una app y me puse con ello.',
      'De vez en cuando cuento en X lo que voy haciendo.',
    ],
    certifications: 'Certificaciones',
    education: 'Formación',
  },

  certifications: [
    { name: 'AZ-900 · Azure Fundamentals', done: true, status: 'Obtenida' },
    { name: 'AI-200 · Azure AI Cloud Developer Associate', done: false, status: 'En preparación' },
  ],
  education: ['CFGS Desarrollo de Aplicaciones Web (DAW)', 'CFGS Desarrollo de Aplicaciones Multiplataforma (DAM)'],

  experienceTitle: 'Experiencia',
  current: 'Actual',
  experience: [
    {
      period: 'Oct 2024 – Actualidad',
      title: 'Software Developer (.NET Backend & Web)',
      place: 'Telco SL',
      current: true,
      description:
        'Trabajo en varios ERP de tráfico y en un sistema de control de presencia: APIs REST en C#/.NET, SQL Server con Entity Framework e integraciones con APIs de terceros. Todo on-premise.',
      highlights: [
        'Bajé una consulta de más de 6 s a menos de 1 s en una pantalla con más de 40 usuarios a la vez, con paginación en el backend.',
        'Encontré una fuga de memoria (instancias de DbContext que no se liberaban) y la arreglé con IDbContextFactory.',
        'Propuse e implanté Azure DevOps en el equipo. Los pipelines compilan y validan cada entrega.',
      ],
    },
    {
      title: 'Summer Camp .NET / Angular / Scrum / Azure',
      place: 'Tracasa',
      description:
        'Equipo Scrum con Azure DevOps: áreas de clientes y estadística de una aplicación .NET con EF Core, SignalR en tiempo real, Identity (JWT) y despliegue en Azure App Service.',
    },
  ] as TimelineItem[],

  stackTitle: 'Stack',
  skills: [
    { group: 'Backend .NET', items: ['C# / .NET 10', 'ASP.NET Core', 'Minimal APIs', 'Clean Architecture', 'REST / OpenAPI', 'SignalR'] },
    { group: 'Microsoft Azure', items: ['Container Apps & Jobs', 'Service Bus + KEDA', 'Azure SQL', 'Key Vault', 'Managed Identities', 'Blob Storage', 'App Service'] },
    { group: 'DevOps & IaC', items: ['Bicep', 'GitHub Actions (OIDC)', 'Azure DevOps Pipelines', 'Docker', '.NET Aspire', 'OpenTelemetry', 'Application Insights'] },
    { group: 'Datos y testing', items: ['SQL Server', 'EF Core', 'xUnit', 'Testcontainers'] },
    { group: 'IA aplicada', items: ['Document Intelligence', 'Microsoft Foundry', 'Structured outputs'] },
    { group: 'También', items: ['Angular', 'TypeScript', 'Flutter', 'Git / PRs / code review', 'Scrum'] },
  ],

  projects: {
    title: 'Proyectos',
    all: 'Todos los proyectos',
    description: 'Proyectos personales y profesionales: .NET, Angular, Azure, IaC e IA aplicada.',
    lead: 'Yuzuy está en producción y lo puedes usar ya. Los demás están en desarrollo o terminados. En cada uno cuento cómo está hecho y por qué tomé esas decisiones.',
    otherRepos: 'Otros repositorios',
    status: 'Estado',
    year: 'Año',
    caseStudy: 'Ver caso de estudio',
    caseStudyOf: 'Ver caso de estudio de',
    code: 'Ver el código',
    summary: 'Versión rápida',
    screenshots: 'Capturas',
    statuses: { 'En producción': 'En producción', 'En desarrollo': 'En desarrollo', Terminado: 'Terminado' },
  },

  blog: { all: 'Todos los artículos' },

  contact: {
    title: '¿Hablamos?',
    text: 'Busco un puesto de backend .NET donde pueda trabajar con Azure e infraestructura como código. Si tienes una vacante, o te apetece hablar de algún proyecto, escríbeme.',
    email: 'Enviar email',
  },

  notFound: {
    title: 'Página no encontrada',
    heading: 'Esta página no existe',
    text: 'Puede que el enlace esté mal o que la haya movido.',
    back: 'Volver al inicio',
  },

  // Descripción de repos de GitHub en este idioma; si un repo no está aquí, sale la de GitHub
  repos: {} as Record<string, string>,
};
