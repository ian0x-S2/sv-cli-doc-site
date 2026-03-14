<script lang="ts">
	import * as Card from '$lib/components/ui/card';
	import { Zap, Bot, Layout, Terminal, Code, Layers, Shield, Cpu } from '@lucide/svelte';

	const features = [
		{
			id: '01',
			title: 'SVELTE_5_RUNES',
			description: 'High-precision reactivity system ($state, $derived, $effect).',
			icon: Code
		},
		{
			id: '02',
			title: 'AGENT_NATIVE',
			description: 'Dual-protocol content: mdsvex (biological) / raw_md (synthetic).',
			icon: Cpu
		},
		{
			id: '03',
			title: 'MICRO_UI_SYSTEM',
			description: 'High-density information delivery with technical minimalism.',
			icon: Layout
		},
		{
			id: '04',
			title: 'UNIX_PHILOSOPHY',
			description: 'Small, composable concepts. Modular technical architecture.',
			icon: Terminal
		}
	];
</script>

<section class="container mx-auto px-4 py-24">
	<!-- System Label Header -->
	<div class="mb-12 flex items-center gap-6">
		<div class="flex items-center gap-2">
			<div class="size-2 rounded-none bg-svelte"></div>
			<span class="font-mono text-[10px] font-extrabold tracking-[0.3em] text-foreground uppercase">CORE_PRINCIPLES</span>
		</div>
		<div class="h-px flex-1 bg-border/20"></div>
		<div class="hidden md:block font-mono text-[9px] text-muted-foreground/40 uppercase">ENGINE_VERSION: 1.0.4</div>
	</div>

	<div class="grid grid-cols-1 gap-px bg-border/20 border border-border/20 sm:grid-cols-2 lg:grid-cols-4">
		{#each features as feature (feature.title)}
			<Card.Root
				class="rounded-none border-none bg-background transition-colors hover:bg-svelte/[0.03] group"
			>
				<Card.Header class="p-8">
					<div class="mb-6 flex items-start justify-between">
						<div class="inline-flex size-6 items-center justify-center text-svelte/50 group-hover:text-svelte transition-colors">
							<feature.icon class="size-4" />
						</div>
						<span class="font-mono text-[10px] text-muted-foreground/30 font-bold">{feature.id}</span>
					</div>
					<Card.Title class="font-mono text-[12px] font-bold tracking-tighter uppercase text-foreground/80 group-hover:text-foreground"
						>{feature.title}</Card.Title
					>
					<Card.Description class="pt-4 font-mono text-[10px] leading-relaxed text-muted-foreground/70 uppercase tracking-tight">
						{feature.description}
					</Card.Description>
				</Card.Header>
			</Card.Root>
		{/each}
	</div>
</section>
