<script lang="ts">
	import * as Button from '$lib/components/ui/button';
	import { ArrowRight, Github, Terminal, Cpu, Database } from '@lucide/svelte';
	import { ThemeToggle } from '../../../shared/ui-kit';

	const systemMetadata = [
		{ label: 'OS', value: 'SVELTE_KIT_2.0' },
		{ label: 'ENGINE', value: 'SVELTE_5_RUNES' },
		{ label: 'STATUS', value: 'ONLINE', accent: true },
		{ label: 'REGION', value: 'EDGE_GLOBAL' }
	];

	const asciiHero = `
   ______   __     __   ______   __       ______  ______    
  /\\  ___\\ /\\ \\  / /  /\\  ___\\ /\\ \\     /\\__  _\\/\\  ___\\   
  \\ \\___  \\\\ \\ \\/ /   \\ \\  __\\ \\ \\ \\____\\/_/\\ \\/\\ \\  __\\   
   \\/\\_____\\\\ \\__/     \\ \\_____\\\\ \\_____\\  \\ \\_\\ \\ \\_____\\ 
    \\/_____/ \\/_/       \\/_____/ \\/_____/   \\/_/  \\/_____/ 
                                                           
    AGENT_READY_SYSTEM_V1.0 // SVELTE_5_CORE
	`;
</script>

<div class="fixed top-4 right-4 z-50">
	<ThemeToggle />
</div>

<section
	class="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden py-20 text-center"
>
	<!-- Micro Grid Background -->
	<div
		class="absolute inset-0 -z-10 bg-[radial-gradient(var(--color-border)/0.15_1px,transparent_1px)] bg-[size:2rem_2rem] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"
	></div>

	<div class="relative z-10 container mx-auto px-4 max-w-4xl">
		<!-- System Header -->
		<div class="mb-10 flex flex-col items-center gap-4">
			<pre class="font-mono text-[5px] leading-[1.1] text-svelte/70 select-none pointer-events-none md:text-[8px]">
				{asciiHero}
			</pre>
			
			<div class="flex items-center gap-6 border border-border/10 bg-muted/5 px-4 py-1.5 backdrop-blur-sm">
				{#each systemMetadata as item}
					<div class="flex flex-col items-start gap-0.5">
						<span class="font-mono text-[7px] text-muted-foreground/50 uppercase tracking-widest">{item.label}</span>
						<span class="font-mono text-[9px] font-bold uppercase tracking-tight {item.accent ? 'text-svelte animate-pulse' : 'text-foreground/70'}">
							{item.value}
						</span>
					</div>
					{#if item !== systemMetadata[systemMetadata.length - 1]}
						<div class="h-4 w-px bg-border/10"></div>
					{/if}
				{/each}
			</div>
		</div>

		<h1
			class="mb-6 font-mono text-3xl font-bold tracking-tighter text-balance sm:text-5xl uppercase"
		>
			The <span class="text-svelte italic underline decoration-svelte/30 underline-offset-8">next-gen</span> docs system
		</h1>

		<p
			class="mx-auto mb-10 max-w-xl font-mono text-[11px] leading-relaxed text-balance text-muted-foreground/80 uppercase tracking-tight"
		>
			Technical documentation protocol for biological and synthetic entities.
			Precision-engineered for high-speed information retrieval.
		</p>

		<div class="flex flex-col items-center justify-center gap-3 sm:flex-row">
			<Button.Root 
				size="sm" 
				class="h-9 rounded-none bg-svelte px-8 font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-white hover:bg-svelte/90" 
				href="/docs"
			>
				INIT_DOCS_ACCESS
				<ArrowRight class="ml-2 size-3" />
			</Button.Root>

			<Button.Root
				variant="outline"
				size="sm"
				class="h-9 rounded-none border-border/20 px-8 font-mono text-[10px] font-bold tracking-[0.2em] uppercase backdrop-blur-sm hover:bg-muted/30"
				href="https://github.com"
			>
				<Github class="mr-2 size-3" />
				SRC_REPO
			</Button.Root>
		</div>
	</div>

	<!-- Bottom decorative line - technical divider -->
	<div class="absolute bottom-0 flex w-full items-center px-4 opacity-30">
		<div class="h-px flex-1 bg-border"></div>
		<div class="mx-4 flex gap-4 font-mono text-[8px] text-muted-foreground">
			<span>40.7128° N, 74.0060° W</span>
			<span>T_UTC_{new Date().getHours()}H</span>
		</div>
		<div class="h-px flex-1 bg-border"></div>
	</div>
</section>
