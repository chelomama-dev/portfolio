import type { es } from './es';

// Textos en inglés. Mismo tono que en español: primera persona, frases cortas y datos concretos.
export const en: typeof es = {
  locale: 'en_US',
  ogImage: '/og-en.png',
  description: 'Roberto López Barbarin, .NET backend developer working with Azure, CI/CD and infrastructure as code.',

  nav: { label: 'Main', about: 'About me', projects: 'Projects', blog: 'Blog', contact: 'Contact', home: 'home' },
  anchors: { projects: 'projects', experience: 'experience', about: 'about', contact: 'contact' },
  skip: 'Skip to content',
  switchTo: { label: 'ES', title: 'Ver esta web en español' },
  footer: 'Built with Astro',

  hero: {
    title: 'I build .NET APIs and run them in production on Azure',
    tagline:
      'At work I do backend with C#, .NET and SQL Server. On my own I built Yuzuy, an API monitor that is now in production on Azure and published on Google Play.',
    contact: 'Get in touch',
    featured: 'See Yuzuy',
    available: 'Open to new opportunities',
    availableMeta: 'Backend · Azure · DevOps',
  },

  specTitle: 'Spec sheet',
  spec: [
    { key: 'Role', value: '.NET backend' },
    { key: 'Stack', value: 'C# · .NET 10 · SQL Server' },
    { key: 'Cloud', value: 'Azure · Bicep · GitHub Actions' },
    { key: 'Since', value: 'Oct 2024' },
    { key: 'Base', value: 'Navarra, Spain (CET)' },
    { key: 'Speaks', value: 'ES native · EN C1' },
  ],

  about: {
    title: 'About me',
    text: [
      'Since October 2024 I have been doing backend in C# and .NET with SQL Server at a small company where everything runs on-premise. The team is small, so I run projects from start to finish and make technical decisions. I also proposed bringing in Azure DevOps, and now every delivery is built and validated in a pipeline.',
      "I don't get to touch the cloud at work, so I learn Azure with my own projects. With Yuzuy I had to do all of it: the backend, the infrastructure in Bicep, the mobile app, getting through the Google Play review and keeping an eye on the Azure bill. Flutter isn't really my thing, but I needed an app, so I got on with it.",
      'Every now and then I post on X about what I am working on (in Spanish).',
    ],
    certifications: 'Certifications',
    education: 'Education',
  },

  certifications: [
    { name: 'AZ-900 · Azure Fundamentals', done: true, status: 'Certified' },
    { name: 'AI-200 · Azure AI Cloud Developer Associate', done: false, status: 'In progress' },
  ],
  education: [
    'Higher Technician in Web Application Development (CFGS DAW)',
    'Higher Technician in Cross-Platform Application Development (CFGS DAM)',
  ],

  experienceTitle: 'Experience',
  current: 'Current',
  experience: [
    {
      period: 'Oct 2024 – Present',
      title: 'Software Developer (.NET Backend & Web)',
      place: 'Telco SL',
      current: true,
      description:
        'I work on several traffic-management ERPs and a time-and-attendance system: REST APIs in C#/.NET, SQL Server with Entity Framework and third-party API integrations. All of it on-premise.',
      highlights: [
        'Cut a query from over 6 s to under 1 s on a screen with 40+ concurrent users, using server-side pagination.',
        'Found a memory leak (DbContext instances that were never released) and fixed it with IDbContextFactory.',
        'Proposed and rolled out Azure DevOps in the team. The pipelines build and validate every delivery.',
      ],
    },
    {
      title: 'Summer Camp .NET / Angular / Scrum / Azure',
      place: 'Tracasa',
      description:
        'Scrum team on Azure DevOps: customer and statistics areas of a .NET application with EF Core, real-time SignalR, Identity (JWT) and deployment to Azure App Service.',
    },
  ],

  stackTitle: 'Stack',
  skills: [
    { group: '.NET backend', items: ['C# / .NET 10', 'ASP.NET Core', 'Minimal APIs', 'Clean Architecture', 'REST / OpenAPI', 'SignalR'] },
    { group: 'Microsoft Azure', items: ['Container Apps & Jobs', 'Service Bus + KEDA', 'Azure SQL', 'Key Vault', 'Managed Identities', 'Blob Storage', 'App Service'] },
    { group: 'DevOps & IaC', items: ['Bicep', 'GitHub Actions (OIDC)', 'Azure DevOps Pipelines', 'Docker', '.NET Aspire', 'OpenTelemetry', 'Application Insights'] },
    { group: 'Data and testing', items: ['SQL Server', 'EF Core', 'xUnit', 'Testcontainers'] },
    { group: 'Applied AI', items: ['Document Intelligence', 'Microsoft Foundry', 'Structured outputs'] },
    { group: 'Also', items: ['Angular', 'TypeScript', 'Flutter', 'Git / PRs / code review', 'Scrum'] },
  ],

  projects: {
    title: 'Projects',
    all: 'All projects',
    description: 'Personal and professional projects: .NET, Angular, Azure, IaC and applied AI.',
    lead: 'Yuzuy is in production and you can use it today. The others are in development or finished. For each one I explain how it is built and why I made those decisions.',
    otherRepos: 'Other repositories',
    status: 'Status',
    year: 'Year',
    caseStudy: 'Read case study',
    caseStudyOf: 'Read the case study for',
    code: 'View the code',
    summary: 'Quick version',
    screenshots: 'Screenshots',
    statuses: { 'En producción': 'In production', 'En desarrollo': 'In development', Terminado: 'Finished' },
  },

  blog: { all: 'All posts' },

  contact: {
    title: "Let's talk",
    text: 'I am looking for a .NET backend role where I can work with Azure and infrastructure as code. If you have an opening, or just want to talk about a project, write to me.',
    email: 'Send email',
  },

  notFound: {
    title: 'Page not found',
    heading: "This page doesn't exist",
    text: 'The link may be wrong, or I may have moved the page.',
    back: 'Back to home',
  },

  repos: {
    portfolio: 'This website. Static Astro site on Cloudflare Workers.',
    'github-standard':
      'My security and configuration baseline for public GitHub repos: rulesets, quiet Dependabot, Actions and secrets, with a script to apply it.',
  },
};
