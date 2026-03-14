import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import fs from 'node:fs/promises';
import path from 'node:path';

async function fileExists(filePath: string) {
	try {
		await fs.access(filePath);
		return true;
	} catch {
		return false;
	}
}

export const GET: RequestHandler = async ({ params }) => {
	const { slug } = params;

	// Normalize slug: remove 'docs/' if present
	const normalizedSlug = slug.startsWith('docs/') ? slug.replace('docs/', '') : slug;

	const docsRoot = path.join(process.cwd(), 'docs');

	// Strategy 1: Direct file match
	let filePath = path.join(docsRoot, `${normalizedSlug}.md`);
	if (!(await fileExists(filePath))) {
		// Strategy 2: Directory index match (e.g., svelte/runes/state -> svelte/runes/state/state.md)
		const segment = normalizedSlug.split('/').pop();
		filePath = path.join(docsRoot, normalizedSlug, `${segment}.md`);

		if (!(await fileExists(filePath))) {
			// Strategy 3: README/index fallback
			filePath = path.join(docsRoot, normalizedSlug, 'index.md');
			if (!(await fileExists(filePath))) {
				filePath = path.join(docsRoot, normalizedSlug, 'README.md');
				if (!(await fileExists(filePath))) {
					throw error(404, `Markdown file not found for slug: ${slug}`);
				}
			}
		}
	}

	try {
		const content = await fs.readFile(filePath, 'utf-8');
		return new Response(content, {
			headers: {
				'Content-Type': 'text/markdown; charset=utf-8'
			}
		});
	} catch (e) {
		throw error(500, `Error reading file: ${filePath}`);
	}
};
