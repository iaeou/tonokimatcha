import { error } from '@sveltejs/kit';
import { findVessel, vessels } from '$lib/data/vessels';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => vessels.map((vessel) => ({ slug: vessel.slug }));

export const load: PageLoad = ({ params }) => {
  const vessel = findVessel(params.slug);
  if (!vessel) throw error(404, 'No such vessel');

  return { vessel };
};
