<script lang="ts">
	import { Cpu, FolderTree, Terminal, Info, Code, FileText, Activity } from '@lucide/svelte';
	import { ThemeToggle, AsciiLogo } from '../shared/ui-kit';
	import { onMount } from 'svelte';

	const systemMetadata = [
		{ label: 'SYS.MODE', value: 'LOCAL_FIRST' },
		{ label: 'SYS.FORMAT', value: 'RAW_MD + SITE' },
		{ label: 'SYS.STATUS', value: 'DETERMINISTIC_ACTIVE', accent: true },
		{ label: 'SYS.RUNTIME', value: 'BUN_READY' }
	];

	const features = [
		{ title: 'DETERMINISTIC_OUTPUT', description: 'Plain-text results, stable ordering, low-noise retrieval. Optimized for LLM inputs.', icon: Cpu, id: 'F-001' },
		{ title: 'SINGLE_SOURCE_DOCS', description: 'Site and CLI both derive from the same root markdown tree. No duplication.', icon: FolderTree, id: 'F-002' },
		{ title: 'PROTOCOL_WORKFLOW', description: 'Search, inspect, extract, and read in discrete steps.', icon: Activity, id: 'F-003' }
	];

	const usageModes = [
		{ title: 'SRC_EXEC', cmd: 'bun ./index.ts <cmd>', desc: 'Local dev runtime' },
		{ title: 'BIN_LINK', cmd: 'sv-doc <cmd>', desc: 'Global environment' },
		{ title: 'SYS_BLD', cmd: 'bun run build', desc: 'Standalone executable' }
	];

	const commands = [
		{ name: 'list', sys: 'cmd.ls', desc: 'List all markdown files found in the doc root lexicographically.', ex: 'sv-doc list' },
		{ name: 'search', sys: 'cmd.find', desc: 'Case-insensitive search. Use --paths for file paths only.', ex: 'sv-doc search "query" --paths' },
		{ name: 'headings', sys: 'cmd.hx', desc: 'Returns all markdown headings from the specified file.', ex: 'sv-doc headings <path>' },
		{ name: 'section', sys: 'cmd.sx', desc: 'Extracts the content under a specific heading.', ex: 'sv-doc section <path> "heading"' },
		{ name: 'outline', sys: 'cmd.map', desc: 'Maps all files under a dir, showing their headings inline.', ex: 'sv-doc outline <dir>' },
		{ name: 'get', sys: 'cmd.cat', desc: 'Returns the full raw markdown content of the file.', ex: 'sv-doc get <path>' }
	];

	let currentHour = $state<number | null>(null);

	onMount(() => {
		currentHour = new Date().getHours();
	});
</script>

<div class="fixed top-4 right-4 z-50">
	<ThemeToggle />
</div>

<main class="relative flex min-h-screen flex-col font-mono bg-background text-foreground selection:bg-svelte/20">
	<!-- Blueprint Grid Background -->
	<div class="fixed inset-0 -z-10 bg-[linear-gradient(var(--color-border)_1px,transparent_1px),linear-gradient(90deg,var(--color-border)_1px,transparent_1px)] bg-[size:16px_16px] opacity-[0.03] dark:opacity-[0.05]"></div>
	
	<!-- Frame Constraints -->
	<div class="flex-1 flex flex-col mx-auto w-full max-w-6xl p-4 sm:p-8">
		
		<!-- SYSTEM HEADER -->
		<header class="flex flex-col gap-8 mb-16 relative">
			<!-- Top Bar Data -->
			<div class="flex justify-between items-end border-b border-border/40 pb-2">
				<div class="flex items-center gap-4">
					<span class="text-[9px] font-bold tracking-[0.2em] text-svelte">SV-DOC</span>
					<span class="text-[9px] text-muted-foreground/60 tracking-widest hidden sm:inline">STRUCTURAL_DOCS_INTERFACE</span>
				</div>
				<span class="text-[9px] text-muted-foreground/50 tracking-widest">T_UTC_{currentHour ?? '--'}:00</span>
			</div>

			<div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
				
				<!-- Logo & Title -->
				<div class="lg:col-span-2 space-y-6">
					<AsciiLogo variant="hero" />
					<div class="space-y-4">
						<h1 class="text-2xl sm:text-4xl font-light tracking-tighter uppercase relative inline-block">
							Deterministic <br/>
							<span class="font-bold text-svelte">Markdown</span> Protocol
							<div class="absolute -right-4 -top-2 size-2 bg-svelte/20 border border-svelte/50"></div>
						</h1>
						<p class="text-[11px] leading-relaxed text-muted-foreground/80 uppercase max-w-lg border-l border-border/40 pl-4 py-1">
							A local-first CLI for reading and searching markdown documentation. <br/>
							Optimized for <span class="text-foreground font-bold">humans</span> and <span class="text-foreground font-bold">AI agents</span>.
						</p>
					</div>
				</div>

				<!-- System Dashboard (Metadata) -->
				<div class="flex flex-col border border-border/30 bg-muted/5">
					<div class="px-3 py-1.5 border-b border-border/30 bg-muted/10 flex justify-between items-center">
						<span class="text-[8px] tracking-[0.2em] text-muted-foreground font-bold">SYSTEM_STATE</span>
						<Activity class="size-3 text-svelte/70" />
					</div>
					<div class="flex flex-col divide-y divide-border/20">
						{#each systemMetadata as item}
							<div class="flex justify-between items-center px-4 py-2 hover:bg-svelte/5 transition-colors">
								<span class="text-[9px] text-muted-foreground tracking-widest">{item.label}</span>
								<span class="text-[9px] font-bold tracking-widest {item.accent ? 'text-svelte' : 'text-foreground/80'}">
									{item.value}
								</span>
							</div>
						{/each}
					</div>
				</div>
			</div>
		</header>

		<!-- SYSTEM DASHBOARD GRID -->
		<div class="grid grid-cols-1 xl:grid-cols-12 gap-8 lg:gap-12 flex-1">
			
			<!-- LEFT COLUMN: Structural Features -->
			<div class="xl:col-span-4 flex flex-col gap-8">
				
				<!-- Module Header -->
				<div class="flex items-center gap-3 border-b border-border/40 pb-2">
					<div class="size-1.5 bg-foreground/40"></div>
					<span class="text-[10px] font-bold tracking-[0.2em] uppercase">Architecture_Specs</span>
				</div>

				<div class="flex flex-col gap-4">
					{#each features as feature}
						<div class="group border border-border/30 p-4 transition-all hover:border-svelte/40 hover:bg-svelte/[0.02] relative">
							<div class="absolute -top-2 -left-2 bg-background border border-border/30 px-1 text-[8px] text-muted-foreground/60">{feature.id}</div>
							<div class="flex items-start gap-4 mt-2">
								<div class="p-2 border border-border/20 bg-muted/10 text-foreground/70 group-hover:text-svelte group-hover:border-svelte/30 transition-colors">
									<svelte:component this={feature.icon} class="size-4" />
								</div>
								<div class="space-y-1.5">
									<h3 class="text-[10px] font-bold uppercase tracking-widest text-foreground/90">{feature.title}</h3>
									<p class="text-[10px] leading-relaxed text-muted-foreground/70">{feature.description}</p>
								</div>
							</div>
						</div>
					{/each}
				</div>

				<!-- Usage Modes -->
				<div class="border border-border/30 bg-muted/5 mt-4">
					<div class="px-3 py-2 border-b border-border/30 bg-background/50 flex items-center justify-between">
						<span class="text-[9px] tracking-widest font-bold">EXECUTION_TARGETS</span>
						<Terminal class="size-3 text-muted-foreground/50" />
					</div>
					<div class="p-3 space-y-3">
						{#each usageModes as mode}
							<div class="flex flex-col gap-1 border-l-2 border-border/20 pl-3 hover:border-svelte/50 transition-colors">
								<div class="flex justify-between items-baseline">
									<span class="text-[9px] font-bold text-foreground/80">{mode.title}</span>
									<span class="text-[8px] text-muted-foreground/50">{mode.desc}</span>
								</div>
								<code class="text-[10px] text-svelte bg-svelte/5 px-1.5 py-0.5 w-fit rounded-sm border border-svelte/10">{mode.cmd}</code>
							</div>
						{/each}
					</div>
				</div>
			</div>

			<!-- RIGHT COLUMN: Protocol Rules & Commands -->
			<div class="xl:col-span-8 flex flex-col gap-8">
				
				<!-- Path Rule Highlight -->
				<div class="border border-svelte/30 bg-svelte/[0.02] p-6 relative overflow-hidden group">
					<div class="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-4 -translate-y-4 group-hover:opacity-20 transition-opacity duration-700">
						<FolderTree class="w-48 h-48 text-svelte" />
					</div>
					
					<div class="flex items-center gap-3 mb-4 relative z-10">
						<div class="size-2 bg-svelte animate-[pulse_3s_ease-in-out_infinite]"></div>
						<h2 class="text-[11px] font-bold tracking-[0.2em] text-svelte uppercase flex items-center gap-2">
							ROOT_PATH_PROTOCOL <Info class="size-3" />
						</h2>
					</div>
					
					<p class="text-[11px] leading-relaxed text-foreground/90 max-w-2xl relative z-10">
						All file paths <span class="font-bold border-b border-svelte/50 pb-0.5">MUST be relative</span> to the documentation root. 
						Do not prefix with <code class="text-[10px] text-svelte bg-svelte/10 px-1 py-0.5 border border-svelte/20 mx-1">docs/</code>. 
						This constraint guarantees deterministic resolution for both humans and agents.
					</p>

					<div class="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border/30 border border-border/30 mt-6 relative z-10">
						<div class="bg-background/80 p-3 flex flex-col gap-2 border-t-2 border-green-500/50">
							<span class="text-[9px] font-bold text-green-500/80 tracking-widest flex items-center gap-2">
								<span class="text-[10px]">+</span> VALID_INPUT
							</span>
							<code class="text-[10px] text-foreground bg-muted/30 p-1.5 border border-border/20 font-mono">sv-doc get svelte/runes.md</code>
						</div>
						<div class="bg-background/80 p-3 flex flex-col gap-2 border-t-2 border-red-500/50 relative">
							<!-- Scratch overlay on invalid code -->
							<div class="absolute inset-x-3 bottom-4 h-px bg-red-500/50 -rotate-1 pointer-events-none"></div>
							
							<span class="text-[9px] font-bold text-red-500/80 tracking-widest flex items-center gap-2">
								<span class="text-[10px]">-</span> INVALID_INPUT
							</span>
							<code class="text-[10px] text-muted-foreground/50 bg-destructive/5 p-1.5 border border-destructive/20 font-mono">sv-doc get docs/svelte/runes.md</code>
						</div>
					</div>
				</div>

				<!-- Command Registry -->
				<div class="flex flex-col border border-border/30 bg-background/50">
					<div class="px-4 py-3 border-b border-border/30 bg-muted/10 flex items-center justify-between">
						<div class="flex items-center gap-3">
							<Code class="size-4 text-foreground/60" />
							<span class="text-[10px] font-bold tracking-[0.2em] uppercase">SYSTEM_REGISTRY: COMMANDS</span>
						</div>
						<span class="text-[9px] text-muted-foreground/60 tracking-widest">COUNT: {commands.length < 10 ? `0${commands.length}` : commands.length}</span>
					</div>
					
					<div class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 gap-px bg-border/20">
						{#each commands as cmd}
							<div class="bg-background p-5 flex flex-col justify-between group hover:bg-muted/5 transition-colors duration-300">
								<div>
									<div class="flex items-center justify-between mb-3">
										<h4 class="text-[11px] font-bold text-svelte uppercase tracking-widest group-hover:pl-1 transition-all">
											{cmd.name}
										</h4>
										<span class="text-[8px] text-muted-foreground/40 font-mono border border-border/40 px-1 py-0.5">{cmd.sys}</span>
									</div>
									<p class="text-[10px] text-muted-foreground/80 leading-relaxed min-h-[2.5rem]">
										{cmd.desc}
									</p>
								</div>
								<div class="mt-4 pt-3 border-t border-border/20 flex flex-col gap-1.5 items-start">
									<span class="text-[7px] tracking-widest text-muted-foreground/40 uppercase">EXAMPLE</span>
									<code class="text-[9px] text-foreground/70 font-mono block w-full truncate bg-muted/20 p-1.5 border border-border/10">
										<span class="text-muted-foreground/40 mr-1.5 select-none">$</span>{cmd.ex}
									</code>
								</div>
							</div>
						{/each}
					</div>
				</div>
			</div>
		</div>

		<!-- SYSTEM FOOTER -->
		<footer class="mt-16 border-t border-border/30 pt-6 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4">
			<div class="flex items-center gap-4">
				<span class="size-1.5 bg-svelte/50 block"></span>
				<span class="text-[9px] text-muted-foreground tracking-[0.3em] uppercase font-bold">END_OF_FILE</span>
			</div>
			
			<div class="flex items-center gap-8 text-[9px] font-bold tracking-widest text-muted-foreground/60 uppercase">
				<a href="https://github.com/ian0x-S2/sv-cli-doc" target="_blank" rel="noreferrer" class="hover:text-svelte transition-colors flex items-center gap-2 group">
					<Code class="size-3 group-hover:text-svelte transition-colors" /> Source_Repo
				</a>
				<div class="h-3 w-px bg-border/40"></div>
				<span class="opacity-70 cursor-default">MIT_LICENSED</span>
			</div>
		</footer>

	</div>
</main>

