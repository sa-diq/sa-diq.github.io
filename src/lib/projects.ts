import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** Every project that is not "planned", in work-page order. */
export async function listedProjects(): Promise<Project[]> {
  const all = await getCollection('projects', (p) => p.data.status !== 'planned');
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const isExternal = (href: string) => /^https?:\/\//.test(href);
export const caseStudyHref = (p: Project) => `/work/${p.id}/`;
