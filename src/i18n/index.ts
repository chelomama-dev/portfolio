import { es } from './es';
import { en } from './en';

export type Lang = 'es' | 'en';
export const text = { es, en };

/** Rutas propias de cada idioma. El blog solo existe en español. */
export const routes = {
  es: { home: '/', projects: '/proyectos', project: (id: string) => `/proyectos/${id}` },
  en: { home: '/en/', projects: '/en/projects', project: (id: string) => `/en/projects/${id}` },
} satisfies Record<Lang, unknown>;
