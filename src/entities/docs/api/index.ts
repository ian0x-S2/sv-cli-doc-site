import type { DocPage } from '../model/index.js';

/**
 * Data access for documentation markdown files.
 */

// import.meta.glob MUST be a literal string for Vite's analysis.
// This glob points to the symlinked docs folder in src/lib/docs.
const modules = import.meta.glob('/src/lib/docs/**/*.md');

/**
 * Get the full map of available documentation modules.
 */
export function getDocModules() {
	return modules;
}

/**
 * Fetch a specific documentation module by its full path.
 */
export async function fetchDocByPath(path: string, slug: string): Promise<DocPage | null> {
	const moduleFn = modules[path];
	if (!moduleFn) return null;

	const module: any = await moduleFn();

	return {
		slug,
		component: module.default,
		metadata: module.metadata || {}
	};
}
