<script lang="ts">
	import { ArrowRight, BookOpen, Layers } from '@lucide/svelte';

	const categories = [
		{
			title: 'Svelte 5',
			icon: BookOpen,
			topics: [
				{ name: 'Runes', path: '/docs/svelte/runes/state' },
				{ name: 'Runtime API', path: '/docs/svelte/runtime/component-api/mount' },
				{ name: 'Template Syntax', path: '/docs/svelte/template/async/async' }
			]
		},
		{
			title: 'SvelteKit',
			icon: Layers,
			topics: [
				{ name: 'Routing', path: '/docs/sveltekit/routing/routing' },
				{ name: 'Load Functions', path: '/docs/sveltekit/load/load' },
				{ name: 'Form Actions', path: '/docs/sveltekit/forms/form-actions' },
				{ name: 'State Management', path: '/docs/sveltekit/state-management/state-management' }
			]
		}
	];
</script>

<section class="border-y border-border/50 bg-muted/5 py-32">
	<div class="container mx-auto px-4">
		<div class="mb-20 text-center">
			<span class="font-mono text-[10px] tracking-widest text-primary uppercase">Documentation</span>
			<h2 class="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Quick Access</h2>
		</div>

		<div class="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24">
			{#each categories as category}
				<div class="group">
					<div class="mb-8 flex items-center gap-3">
						<category.icon class="size-5 text-primary" />
						<h3 class="font-mono text-sm font-bold tracking-tight uppercase">
							{category.title}
						</h3>
					</div>

					<ul class="space-y-px">
						{#each category.topics as topic}
							<li>
								<a
									href={topic.path}
									class="group/link flex items-center justify-between border-b border-border/40 py-4 transition-colors hover:border-primary/50"
								>
									<span class="text-lg font-medium text-muted-foreground transition-colors group-hover/link:text-foreground">
										{topic.name}
									</span>
									<ArrowRight
										class="size-4 -translate-x-2 opacity-0 transition-all group-hover/link:translate-x-0 group-hover/link:opacity-100"
									/>
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</div>
</section>
