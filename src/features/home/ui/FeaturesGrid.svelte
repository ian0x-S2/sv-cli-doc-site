<script lang="ts">
	import * as Card from '$lib/components/ui/card';
	import { Zap, Bot, Layout, Terminal } from '@lucide/svelte';

	const features = [
		{
			title: 'Svelte 5 Runes',
			description: 'Deeply integrated $state, $derived, and $effect patterns for the modern web.',
			icon: Zap
		},
		{
			title: 'Agent Native',
			description: 'Single-source content served as Markdown for LLMs and mdsvex for humans.',
			icon: Bot
		},
		{
			title: 'Technical UI',
			description: 'Precise, performance-first interface built with Tailwind CSS v4.',
			icon: Layout
		},
		{
			title: 'Unix Mindset',
			description: 'Small, composable Markdown concepts following the Unix philosophy.',
			icon: Terminal
		}
	];
</script>

<section class="container mx-auto px-4 py-32">
	<div class="mb-20 text-center">
		<span class="font-mono text-[10px] tracking-widest text-primary uppercase">Core Principles</span>
		<h2 class="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Engineered for Clarity</h2>
	</div>

	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
		{#each features as feature (feature.title)}
			<Card.Root
				class="rounded-none border border-border/40 bg-muted/10 transition-colors hover:border-primary/50 hover:bg-muted/30"
			>
				<Card.Header class="p-8">
					<div class="mb-6 inline-flex size-6 items-center justify-center text-primary">
						<feature.icon class="size-4" />
					</div>
					<Card.Title class="font-mono text-sm font-medium tracking-tight uppercase"
						>{feature.title}</Card.Title
					>
					<Card.Description class="pt-4 text-base leading-relaxed text-muted-foreground/80">
						{feature.description}
					</Card.Description>
				</Card.Header>
			</Card.Root>
		{/each}
	</div>
</section>
