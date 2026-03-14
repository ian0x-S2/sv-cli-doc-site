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

<section class="container mx-auto px-4 py-20">
	<div class="mb-12 flex items-center gap-4">
		<span class="font-mono text-[9px] font-medium tracking-widest text-primary uppercase">01 / Core Principles</span>
		<div class="h-px flex-1 bg-border/40"></div>
	</div>

	<div class="grid grid-cols-1 gap-px bg-border/40 sm:grid-cols-2 lg:grid-cols-4">
		{#each features as feature (feature.title)}
			<Card.Root
				class="rounded-none border-none bg-background transition-colors hover:bg-muted/10 group"
			>
				<Card.Header class="p-6">
					<div class="mb-4 inline-flex size-5 items-center justify-center text-primary/70 group-hover:text-primary">
						<feature.icon class="size-3.5" />
					</div>
					<Card.Title class="font-mono text-[11px] font-bold tracking-tight uppercase"
						>{feature.title}</Card.Title
					>
					<Card.Description class="pt-3 text-xs leading-relaxed text-muted-foreground/70">
						{feature.description}
					</Card.Description>
				</Card.Header>
			</Card.Root>
		{/each}
	</div>
</section>
