import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { getDocPageBySlug } from '../../../features/docs/index.js';

export const load: PageLoad = async ({ params }) => {
	const { slug } = params;
	const doc = await getDocPageBySlug(slug);

	if (!doc) {
		throw error(404, `Docs page not found: ${slug}`);
	}

	return {
		path: slug,
		...doc
	};
};
