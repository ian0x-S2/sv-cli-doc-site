<script lang="ts">
	import * as Card from '$lib/components/ui/card/index.js';
	import { ArrowRight, FileText, Globe, Terminal, Cpu } from '@lucide/svelte';
	import { fade } from 'svelte/transition';

	const features = [
		{
			title: 'Human Friendly',
			description: 'Clean, readable documentation with improved typography and layout.',
			icon: Globe
		},
		{
			title: 'Agent Friendly',
			description: 'Raw Markdown files available for AI agents via API endpoints.',
			icon: Cpu
		},
		{
			title: 'Unix Philosophy',
			description: 'Simple, modular files. Predictable structure. Easy to search.',
			icon: Terminal
		}
	];

	const sections = [
		{
			title: 'Svelte 5 Runes',
			href: '/docs/svelte/runes/state/state',
			description: 'Learn about the new reactivity system: $state, $derived, $effect.'
		},
		{
			title: 'SvelteKit Routing',
			href: '/docs/sveltekit/routing/routing',
			description: 'File-system based routing, layouts, and API endpoints.'
		},
		{
			title: 'Data Loading',
			href: '/docs/sveltekit/load/load',
			description: 'Server-side data fetching, form actions, and state management.'
		}
	];
</script>

<div class="w-full max-w-5xl mx-auto py-12 px-4 md:px-8" in:fade={{ duration: 300 }}>
	<div class="mb-16 space-y-6">
		<h1 class="text-4xl font-extrabold tracking-tight lg:text-5xl text-foreground">
			Documentation
		</h1>
		<p class="text-xl text-muted-foreground leading-relaxed max-w-3xl">
			A dual-format documentation system designed for both humans and AI agents.
			Follows the Unix philosophy: simple, composable, and readable.
		</p>
	</div>

	<div class="grid gap-6 md:grid-cols-3 mb-16">
		{#each features as feature}
			{@const Icon = feature.icon}
			<Card.Root class="bg-muted/30 border-muted">
				<Card.Header>
					<div class="mb-2 w-fit rounded-lg bg-background p-2 ring-1 ring-border">
						<Icon class="size-5 text-primary" />
					</div>
					<Card.Title class="text-lg">{feature.title}</Card.Title>
				</Card.Header>
				<Card.Content>
					<p class="text-sm text-muted-foreground">{feature.description}</p>
				</Card.Content>
			</Card.Root>
		{/each}
	</div>

	<div class="space-y-8">
		<h2 class="text-2xl font-semibold tracking-tight border-b border-border/50 pb-2">
			Popular Topics
		</h2>
		
		<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
			{#each sections as section}
				<a 
					href={section.href}
					class="group relative overflow-hidden rounded-lg border border-border bg-background p-6 hover:border-primary/50 transition-all hover:shadow-md"
				>
					<div class="mb-2 flex items-center justify-between">
						<h3 class="font-semibold text-foreground group-hover:text-primary transition-colors">
							{section.title}
						</h3>
						<ArrowRight class="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
					</div>
					<p class="text-sm text-muted-foreground">
						{section.description}
					</p>
				</a>
			{/each}
		</div>
	</div>
</div>
