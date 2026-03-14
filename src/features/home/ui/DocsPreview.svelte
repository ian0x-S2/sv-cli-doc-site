<script lang="ts">
	import { ArrowRight, BookOpen, Layers, Zap } from '@lucide/svelte';

	const categories = [
		{
			title: 'Runes & Logic',
			icon: Zap,
			topics: [
				{ name: '$state', path: '/docs/svelte/runes/state/state' },
				{ name: '$derived', path: '/docs/svelte/runes/derived/derived' },
				{ name: '$effect', path: '/docs/svelte/runes/effects/effect' },
				{ name: '$props', path: '/docs/svelte/runes/props/props' }
			]
		},
		{
			title: 'Runtime & Template',
			icon: BookOpen,
			topics: [
				{ name: 'Control Flow', path: '/docs/svelte/template/control-flow/if' },
				{ name: 'Snippets', path: '/docs/svelte/template/control-flow/snippet' },
				{ name: 'Lifecycle', path: '/docs/svelte/runtime/lifecycle/on-mount' },
				{ name: 'Component API', path: '/docs/svelte/runtime/component-api/mount' }
			]
		},
		{
			title: 'SvelteKit',
			icon: Layers,
			topics: [
				{ name: 'Routing', path: '/docs/sveltekit/routing/routing' },
				{ name: 'Load Functions', path: '/docs/sveltekit/load/load' },
				{ name: 'Form Actions', path: '/docs/sveltekit/forms/form-actions' },
				{ name: 'Remote Functions', path: '/docs/sveltekit/remote-functions/remote-functions' }
			]
		}
	];
</script>

<section class="border-y border-border/20 bg-muted/2 py-20">
	<div class="container mx-auto px-4">
		<div class="mb-12 flex items-center gap-4">
			<span class="font-mono text-[9px] font-medium tracking-widest text-primary uppercase"
				>02 / Documentation</span
			>
			<div class="h-px flex-1 bg-border/40"></div>
		</div>

		<div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
			{#each categories as category (category.title)}
				<div class="group border border-border/40 bg-background/50 p-6">
					<div class="mb-6 flex items-center gap-2">
						<category.icon class="size-4 text-primary/70" />
						<h3 class="font-mono text-[11px] font-bold tracking-tight uppercase">
							{category.title}
						</h3>
					</div>

					<ul class="space-y-px">
						{#each category.topics as topic (topic.path)}
							<li>
								<a
									href={topic.path}
									class="group/link flex items-center justify-between border-b border-border/10 py-3 transition-colors hover:border-primary/30"
								>
									<span
										class="font-mono text-[10px] text-muted-foreground/80 transition-colors group-hover/link:text-foreground"
									>
										{topic.name}
									</span>
									<ArrowRight
										class="size-3 -translate-x-1 opacity-0 transition-all group-hover/link:translate-x-0 group-hover/link:opacity-100"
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
