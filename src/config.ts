// ─────────────────────────────────────────────────────────────
//  Datos que no cambian con el idioma. Los textos están en src/i18n/es.ts y en.ts.
//  Fuente de verdad: claude-job-finder/perfil.md — nada que no esté allí.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Roberto López Barbarin',
  initials: 'RL',
  role: 'Backend .NET · Azure · DevOps',
  available: true, // muestra la brida "Abierto a nuevas oportunidades"
  email: 'rlopezbarbarin@gmail.com',
  // CV descargable: se genera desde cv/*.html con cv/build.sh. Cada botón solo aparece si su PDF existe.
  cv: [
    { lang: 'es', label: 'CV ES', title: 'Descargar CV en español', href: '/cv/roberto-lopez-barbarin-cv-es.pdf' },
    { lang: 'en', label: 'CV EN', title: 'Download CV in English', href: '/cv/roberto-lopez-barbarin-cv-en.pdf' },
  ],
  social: {
    github: 'https://github.com/chelomama-dev',
    linkedin: 'https://www.linkedin.com/in/rlopezbarbarin',
    x: 'https://x.com/chelomama_dev',
  },
  githubUser: 'chelomama-dev',
};
