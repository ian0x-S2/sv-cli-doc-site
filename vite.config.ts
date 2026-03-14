import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [tailwindcss(), sveltekit()],
	ssr: {
		noExternal: ['@lucide/svelte', 'bits-ui']
	},
	server: {
		fs: {
			// Allow serving files from the project root's docs directory
			// which is outside the src/ directory but symlinked into it.
			allow: ['docs', '.']
		}
	}
});
