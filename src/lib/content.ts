import { getCollection, type CollectionEntry } from 'astro:content';

export type WorkEntry = CollectionEntry<'research'> | CollectionEntry<'projects'>;

/** Drafts are visible in `npm run dev` only. */
export const isVisible = (entry: { data: { draft: boolean } }) => import.meta.env.DEV || !entry.data.draft;

const byOrder = (a: WorkEntry, b: WorkEntry) =>
  a.data.order - b.data.order || b.data.date.valueOf() - a.data.date.valueOf();

export async function getResearch() {
  return (await getCollection('research', isVisible)).sort(byOrder);
}

export async function getProjects() {
  return (await getCollection('projects', isVisible)).sort(byOrder);
}

export async function getNotes() {
  return (await getCollection('notes', isVisible)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const statusLabel: Record<WorkEntry['data']['status'], string> = {
  ongoing: 'Ongoing',
  released: 'Public release, awaiting review',
  completed: 'Completed',
  published: 'Published',
  prototype: 'Experimental prototype',
  archived: 'Archived',
};

export const kindLabel = { research: 'Research', projects: 'Project' } as const;

export const hrefFor = (entry: WorkEntry) => `/${entry.collection}/${entry.id}/`;
