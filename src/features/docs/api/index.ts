import { getDocModules, fetchDocByPath, type DocPage } from '../../../entities/docs/index.js';

/**
 * Feature-level API to retrieve a documentation page by its slug.
 * Implements various fallback strategies (direct, directory index, README).
 */
export async function getDocPageBySlug(slug: string): Promise<DocPage | null> {
	const modules = getDocModules();
	const modulePaths = Object.keys(modules);

	// Strategy 1: Direct match
	let match = modulePaths.find((key) => key.endsWith(`${slug}.md`));

	// Strategy 2: Directory index match
	if (!match) {
		const segment = slug.split('/').pop();
		match = modulePaths.find((key) => key.endsWith(`${slug}/${segment}.md`));
	}

	// Strategy 3: README/index fallback
	if (!match) {
		match = modulePaths.find(
			(key) => key.endsWith(`${slug}/index.md`) || key.endsWith(`${slug}/README.md`)
		);
	}

	if (!match) return null;

	return await fetchDocByPath(match, slug);
}
