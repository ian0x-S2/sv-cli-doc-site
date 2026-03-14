import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	const { slug } = params;

	// import.meta.glob MUST be a literal string for Vite's analysis
	const modules = import.meta.glob('/src/lib/docs/**/*.md');
	const modulePaths = Object.keys(modules);

	// Strategy 1: Direct match
	let match = modulePaths.find((key) => key.endsWith(`${slug}.md`));

	// Strategy 2: Directory index match
	if (!match) {
		const segment = slug.split('/').pop();
		match = modulePaths.find((key) => key.endsWith(`${slug}/${segment}.md`));
	}

	// Strategy 3: README fallback
	if (!match) {
		match = modulePaths.find((key) => key.endsWith(`${slug}/index.md`) || key.endsWith(`${slug}/README.md`));
	}

	if (!match) {
		throw error(404, `Docs page not found: ${slug}`);
	}

	// Import the module dynamically (Vite will be able to trace this back to the glob)
	const module: any = await modules[match]();

	return {
		path: slug,
		match,
		component: module.default,
		metadata: module.metadata || {}
	};
};
