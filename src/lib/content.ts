import { getCollection, type CollectionEntry } from 'astro:content';
import { showProposedServices } from '../config';
import type { Lang } from '../i18n/ui';

export type Service = CollectionEntry<'services'>;
export type Build = CollectionEntry<'builds'>;

/** 'en/auction-buying' → 'auction-buying' */
export const slugOf = (id: string) => id.split('/').slice(1).join('/');

export async function getServices(lang: Lang): Promise<Service[]> {
  const all = await getCollection('services', (s) => s.id.startsWith(`${lang}/`));
  return all
    .filter((s) => showProposedServices || s.data.status === 'core')
    .sort((a, b) => a.data.order - b.data.order);
}

/** Splits services into the groups shown on the site. */
export function groupServices(services: Service[]) {
  return {
    core: services.filter((s) => s.data.status === 'core' && s.data.audience === 'private'),
    business: services.filter((s) => s.data.status === 'core' && s.data.audience === 'business'),
    proposed: services.filter((s) => s.data.status === 'proposed'),
  };
}

export async function getBuilds(lang: Lang): Promise<Build[]> {
  const all = await getCollection('builds', (b) => b.id.startsWith(`${lang}/`));
  return all.sort((a, b) => a.data.order - b.data.order);
}
