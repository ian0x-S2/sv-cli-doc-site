<script lang="ts">
	import { ArrowRight, Terminal } from '@lucide/svelte';
	import { fade } from 'svelte/transition';

	const cliCommands = [
		{
			id: '01',
			title: 'LIST_MODULES',
			command: 'sv-doc list',
			description: 'Enumerate all available documentation modules in the local repository.'
		},
		{
			id: '02',
			title: 'MAP_STRUCTURE',
			command: 'sv-doc outline [dir]',
			description: 'Full recursive map of concepts with inline heading hierarchy for structural analysis.'
		},
		{
			id: '03',
			title: 'SEARCH_PROTOCOL',
			command: 'sv-doc search <query> [--paths]',
			description: 'Deterministic full-text search. Use --paths for agent-optimized file discovery.'
		},
		{
			id: '04',
			title: 'GET_RAW_DATA',
			command: 'sv-doc get <path>',
			description: 'Retrieve the raw, unrendered markdown content of a specific documentation module.'
		},
		{
			id: '05',
			title: 'SECTION_EXTRACTION',
			command: 'sv-doc section <path> <heading> [--follow-related]',
			description: 'Surgical extraction of logic blocks. --follow-related recursively pulls connected concepts.'
		},
		{
			id: '06',
			title: 'EXTRACT_HEADINGS',
			command: 'sv-doc headings <path>',
			description: 'Extract document table of contents without body content for quick conceptual mapping.'
		}
	];

	const asciiArt = `
   ______ _    __     ____  ____  ______
  / ____/| |  / /    / __ \\/ __ \\/ ____/
  \\___ \\ | | / /    / / / / / / / /     
  ____/ / | |/ /    / /_/ / /_/ / /___   
 /_____/  |___/    /_____/\\____/\\____/   
                                                  
    DOCS_PROTOCOL_V1.0 // SV_DOC_READY
	`;
</script>

<div class="w-full max-w-4xl mx-auto py-8 px-4 md:px-6 lg:py-12" in:fade={{ duration: 200 }}>
	<!-- Header Section -->
	<header class="mb-16 space-y-8">
		<div class="flex items-center gap-3 mb-4">
			<div class="size-1.5 rounded-full bg-svelte animate-pulse"></div>
			<span class="font-mono text-[10px] tracking-[0.2em] text-svelte uppercase font-bold">CLI System Online</span>
		</div>
		
		<pre class="font-mono text-[7px] leading-[1.1] text-svelte/80 overflow-x-auto whitespace-pre select-none pointer-events-none md:text-[10px]">
			{asciiArt}
		</pre>

		<div class="max-w-2xl pt-4">
			<h1 class="font-mono text-2xl font-bold tracking-tighter uppercase mb-4 text-foreground/90">
				SV-DOC_Index
			</h1>
			<p class="font-mono text-[11px] leading-relaxed text-muted-foreground/70 uppercase tracking-tight mb-8">
				High-performance markdown navigation. Instant startup via Bun.
				Optimized for deterministic agent-based retrieval.
			</p>

			<div class="space-y-8 mb-16">
				<div class="flex items-center gap-3">
					<span class="font-mono text-[9px] font-bold tracking-[0.2em] text-foreground/30 uppercase">00_Installation_Protocol</span>
					<div class="h-px flex-1 bg-border/10"></div>
				</div>
				
				<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
					<!-- Bunx Method -->
					<div class="group space-y-4">
						<div class="flex items-center gap-2">
							<span class="size-1.5 bg-svelte rounded-full"></span>
							<span class="font-mono text-[9px] text-muted-foreground uppercase tracking-widest">Option_01</span>
						</div>
						<p class="font-mono text-[10px] leading-relaxed text-foreground/70">
							You can run <code class="text-svelte bg-svelte/5 px-1 font-bold">sv-doc</code> without installation using <code class="text-svelte">bunx</code>:
						</p>
						<div class="bg-muted/5 border border-border/10 p-3 font-mono text-[10px] text-svelte group-hover:bg-muted/10 transition-colors">
							<span class="opacity-30 mr-2">$</span>bunx sv-doc list
						</div>
					</div>

					<!-- Global Method -->
					<div class="group space-y-4">
						<div class="flex items-center gap-2">
							<span class="size-1.5 bg-svelte rounded-full"></span>
							<span class="font-mono text-[9px] text-muted-foreground uppercase tracking-widest">Option_02</span>
						</div>
						<p class="font-mono text-[10px] leading-relaxed text-foreground/70">
							Alternatively, install and link the binary for global use:
						</p>
						<div class="bg-muted/5 border border-border/10 p-3 font-mono text-[10px] text-svelte space-y-1 group-hover:bg-muted/10 transition-colors">
							<div><span class="opacity-30 mr-2">$</span>bun install</div>
							<div><span class="opacity-30 mr-2">$</span>bun link</div>
							<div class="text-muted-foreground/40 mt-2 text-[9px] italic"># Now you can use 'sv-doc' from anywhere</div>
						</div>
					</div>

					<!-- Source Method -->
					<div class="group space-y-4">
						<div class="flex items-center gap-2">
							<span class="size-1.5 bg-svelte rounded-full"></span>
							<span class="font-mono text-[9px] text-muted-foreground uppercase tracking-widest">Option_03</span>
						</div>
						<p class="font-mono text-[10px] leading-relaxed text-foreground/70">
							Or run it directly from the source:
						</p>
						<div class="bg-muted/5 border border-border/10 p-3 font-mono text-[10px] text-svelte group-hover:bg-muted/10 transition-colors">
							<span class="opacity-30 mr-2">$</span>bun ./index.ts &lt;command&gt; [args]
						</div>
					</div>
				</div>
			</div>
		</div>
	</header>

	<!-- CLI Protocol Section -->
	<div class="mb-8 flex items-center gap-3">
		<div class="h-px flex-1 bg-border/20"></div>
		<span class="font-mono text-[9px] font-bold tracking-widest text-muted-foreground/40 uppercase">CLI_Usage_Protocol</span>
		<div class="h-px flex-1 bg-border/20"></div>
	</div>

	<div class="grid gap-px bg-border/10 border border-border/10 mb-20">
		{#each cliCommands as item}
			<div class="group relative bg-background p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
				<div class="space-y-3">
					<div class="flex items-center gap-3">
						<span class="font-mono text-[9px] text-svelte font-bold tracking-widest">{item.id}</span>
						<h3 class="font-mono text-xs font-bold tracking-tight text-foreground/80 uppercase">
							{item.title}
						</h3>
					</div>
					<div class="bg-muted/30 border border-border/10 p-2 font-mono text-[10px] text-svelte/90 flex items-center gap-2">
						<span class="text-muted-foreground/40">$</span>
						{item.command}
					</div>
				</div>
				<p class="font-mono text-[10px] text-muted-foreground/60 uppercase tracking-tighter max-w-xs md:text-right">
					{item.description}
				</p>
			</div>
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
