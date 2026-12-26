import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

export type Project = {
  id: string;
  data: CollectionEntry<'projects'>['data'];
  /** Entrada con el cuerpo en el idioma pedido, para pasarla a render() */
  body: CollectionEntry<'projects'> | CollectionEntry<'projectsEn'>;
};

/**
 * Proyectos ordenados. Estado, stack, orden, repo e imágenes salen siempre del .md en español;
 * el de projects-en solo aporta textos. Si falta una traducción, el build falla.
 */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const base = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  if (lang === 'es') return base.map((p) => ({ id: p.id, data: p.data, body: p }));

  const translations = new Map((await getCollection('projectsEn')).map((p) => [p.id, p]));
  return base.map((p) => {
    const tr = translations.get(p.id);
    if (!tr) throw new Error(`Falta la traducción: src/content/projects-en/${p.id}.md`);
    for (const key of ['highlights', 'links', 'shots'] as const) {
      if (tr.data[key].length !== p.data[key].length) {
        throw new Error(`projects-en/${p.id}.md: "${key}" tiene ${tr.data[key].length} elementos y en español hay ${p.data[key].length}`);
      }
    }
    return {
      id: p.id,
      body: tr,
      data: {
        ...p.data,
        summary: tr.data.summary,
        highlights: tr.data.highlights,
        links: p.data.links.map((l, i) => ({ ...l, ...tr.data.links[i] })),
        shots: p.data.shots.map((s, i) => ({ ...s, ...tr.data.shots[i] })),
      },
    };
  });
}
