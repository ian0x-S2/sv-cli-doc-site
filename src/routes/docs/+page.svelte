<script lang="ts">
	import { ArrowRight, Terminal } from '@lucide/svelte';
	import { fade } from 'svelte/transition';

	const sections = [
		{
			id: '01',
			title: 'SVELTE_5_RUNES',
			href: '/docs/svelte/runes/state/state',
			description: 'Reactivity system: $state, $derived, $effect.'
		},
		{
			id: '02',
			title: 'SVELTEKIT_ROUTING',
			href: '/docs/sveltekit/routing/routing',
			description: 'FS-based routing, layouts, and API endpoints.'
		},
		{
			id: '03',
			title: 'DATA_LOADING',
			href: '/docs/sveltekit/load/load',
			description: 'SSR, form actions, and state management.'
		}
	];

	const asciiArt = `
   _____ __      ________ _   _______ ______ 
  / ____|\\ \\    / /  ____| | |__   __|  ____|
 | (___   \\ \\  / /| |__  | |    | |  | |__   
  \\___ \\   \\ \\/ / |  __| | |    | |  |  __|  
  ____) |   \\  /  | |____| |____| |  | |____ 
 |_____/     \\/   |______|______|_|  |______|
                                             
    DOCS_PROTOCOL_V1.0 // AGENT_READY
	`;
</script>

<div class="w-full max-w-4xl mx-auto py-8 px-4 md:px-6 lg:py-12" in:fade={{ duration: 200 }}>
	<!-- Header Section -->
	<header class="mb-16 space-y-8">
		<div class="flex items-center gap-3 mb-4">
			<div class="size-1.5 rounded-full bg-svelte animate-pulse"></div>
			<span class="font-mono text-[10px] tracking-[0.2em] text-svelte uppercase font-bold">System Online</span>
		</div>
		
		<pre class="font-mono text-[7px] leading-[1.1] text-svelte/80 overflow-x-auto whitespace-pre select-none pointer-events-none md:text-[10px]">
			{asciiArt}
		</pre>

		<div class="max-w-2xl pt-4">
			<h1 class="font-mono text-2xl font-bold tracking-tighter uppercase mb-4 text-foreground/90">
				Documentation_Index
			</h1>
			<p class="font-mono text-[11px] leading-relaxed text-muted-foreground/70 uppercase tracking-tight">
				Dual-format protocol for biological and synthetic entities.
				UNIX-style modularity. High-density information delivery.
			</p>
		</div>
	</header>

	<!-- Main Navigation Grid -->
	<div class="grid gap-px bg-border/10 border border-border/10 mb-20">
		{#each sections as section}
			<a 
				href={section.href}
				class="group relative bg-background p-6 hover:bg-svelte/[0.02] transition-colors flex items-center justify-between"
			>
				<div class="space-y-2">
					<div class="flex items-center gap-3">
						<span class="font-mono text-[9px] text-svelte font-bold tracking-widest">{section.id}</span>
						<h3 class="font-mono text-sm font-bold tracking-tight text-foreground/80 group-hover:text-svelte transition-colors">
							{section.title}
						</h3>
					</div>
					<p class="font-mono text-[10px] text-muted-foreground/60 uppercase tracking-tighter ml-7">
						{section.description}
					</p>
				</div>
				<ArrowRight class="size-3.5 text-muted-foreground/30 group-hover:text-svelte group-hover:translate-x-1 transition-all" />
			</a>
		{/each}
	</div>

	<!-- Footer Technical Data -->
	<footer class="border-t border-border/10 pt-8">
		<div class="grid grid-cols-2 md:grid-cols-4 gap-8">
			<div class="space-y-2">
				<span class="block font-mono text-[9px] font-bold text-muted-foreground/40 uppercase tracking-widest text-center md:text-left">Architecture</span>
				<span class="block font-mono text-[10px] text-foreground/60 uppercase text-center md:text-left">Feature-Sliced</span>
			</div>
			<div class="space-y-2">
				<span class="block font-mono text-[9px] font-bold text-muted-foreground/40 uppercase tracking-widest text-center md:text-left">Engine</span>
				<span class="block font-mono text-[10px] text-foreground/60 uppercase text-center md:text-left">Svelte_5.0</span>
			</div>
			<div class="space-y-2">
				<span class="block font-mono text-[9px] font-bold text-muted-foreground/40 uppercase tracking-widest text-center md:text-left">Format</span>
				<span class="block font-mono text-[10px] text-foreground/60 uppercase text-center md:text-left">MDX + RAW_MD</span>
			</div>
			<div class="space-y-2 text-center md:text-left">
				<span class="block font-mono text-[9px] font-bold text-muted-foreground/40 uppercase tracking-widest">Status</span>
				<span class="block font-mono text-[10px] text-svelte uppercase">Validated</span>
			</div>
		</div>
	</footer>
</div>

<style>
	:global(.prose) {
		max-width: none;
	}
</style>
