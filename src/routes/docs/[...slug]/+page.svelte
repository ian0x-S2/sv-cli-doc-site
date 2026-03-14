<script lang="ts">
	import { page } from '$app/state';
	import { ArrowUpRight, FileText, Calendar, Clock, ChevronRight, Home } from '@lucide/svelte';
	import * as Button from '$lib/components/ui/button/index.js';
	import { fade } from 'svelte/transition';

	let { data } = $props();

	// Helper to capitalize breadcrumbs
	function capitalize(str: string) {
		return str.charAt(0).toUpperCase() + str.slice(1).replace(/-/g, ' ');
	}

	// Helper to format date
	function formatDate(dateString: string) {
		if (!dateString) return '';
		return new Date(dateString).toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}

	// Derive breadcrumbs from path
	let breadcrumbs = $derived.by(() => {
		const segments = data.path.split('/').filter(Boolean);
		return segments.map((segment, i) => ({
			label: capitalize(segment),
			href: '/docs/' + segments.slice(0, i + 1).join('/'),
			isLast: i === segments.length - 1
		}));
	});

	// Extract metadata safely
	let title = $derived(data.metadata?.title || capitalize(data.path.split('/').pop() || 'Untitled'));
	let description = $derived(data.metadata?.description);
	let lastUpdated = $derived(data.metadata?.date);
</script>

<div class="w-full max-w-4xl mx-auto py-6 px-4 md:px-6 lg:py-8" in:fade={{ duration: 200 }}>
	<!-- Breadcrumbs - Micro Style -->
	<nav class="flex items-center gap-1 text-[9px] font-mono tracking-tight text-muted-foreground/60 mb-6 overflow-x-auto whitespace-nowrap uppercase">
		<a 
			href="/docs" 
			class="flex items-center gap-1 hover:text-primary transition-colors font-semibold"
		>
			<Home class="size-2.5" />
			<span>Root</span>
		</a>
		
		{#each breadcrumbs as crumb}
			<ChevronRight class="size-2.5 text-muted-foreground/30 flex-shrink-0" />
			{#if crumb.isLast}
				<span class="font-bold text-foreground/80">{crumb.label}</span>
			{:else}
				<a 
					href={crumb.href} 
					class="hover:text-primary transition-colors"
				>
					{crumb.label}
				</a>
			{/if}
		{/each}
	</nav>

	<!-- Page Header - Compact -->
	<header class="mb-10 border-b border-border/10 pb-6 space-y-4">
		<div class="space-y-2">
			<div class="flex items-start justify-between gap-4">
				<h1 class="scroll-m-20 text-2xl font-bold tracking-tight sm:text-3xl text-foreground/90 uppercase font-mono">
					{title}
				</h1>
				
				<div class="hidden sm:block">
					<Button.Root 
						href={`/api/agent/${data.path}`} 
						data-sveltekit-reload
						variant="outline" 
						size="sm" 
						class="font-mono text-[9px] gap-2 h-7 px-3 uppercase tracking-wider bg-muted/10 border-border/20"
					>
						<FileText class="size-3" />
						RAW_ACCESS
					</Button.Root>
				</div>
			</div>

			{#if description}
				<p class="text-sm text-muted-foreground/80 leading-relaxed max-w-2xl font-mono">
					{description}
				</p>
			{/if}
		</div>

		<div class="flex flex-wrap items-center gap-x-4 gap-y-2 text-[9px] text-muted-foreground/50 font-mono uppercase tracking-widest">
			{#if lastUpdated}
				<div class="flex items-center gap-1.5">
					<Calendar class="size-3" />
					<span>Updated_{formatDate(lastUpdated)}</span>
				</div>
			{/if}
			
			<div class="flex items-center gap-1.5">
				<Clock class="size-3" />
				<span>Est_{Math.ceil((JSON.stringify(data).length / 1000))}M_Read</span>
			</div>
		</div>
	</header>

	<!-- Content - Refined Prose -->
	<article class="prose prose-sm prose-zinc dark:prose-invert max-w-none 
		prose-headings:scroll-m-20 prose-headings:font-bold prose-headings:tracking-tight prose-headings:font-mono prose-headings:uppercase
		prose-h2:text-lg prose-h2:mt-8 prose-h2:pb-1 prose-h2:border-b prose-h2:border-border/10
		prose-h3:text-sm prose-h3:mt-6
		prose-p:leading-relaxed prose-p:mb-4 prose-p:text-muted-foreground/90
		prose-ul:my-4 prose-ul:list-disc prose-ul:pl-5
		prose-li:my-1
		prose-a:text-primary/80 prose-a:font-semibold prose-a:no-underline hover:prose-a:text-primary prose-a:underline prose-a:decoration-primary/20 prose-a:underline-offset-4
		prose-blockquote:border-l-2 prose-blockquote:border-primary/30 prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-muted-foreground/70
		prose-hr:border-border/10
		prose-code:bg-muted/30 prose-code:px-1 prose-code:py-0.5 prose-code:rounded-none prose-code:font-mono prose-code:text-[11px] prose-code:before:content-none prose-code:after:content-none
		prose-pre:bg-muted/20 prose-pre:border prose-pre:border-border/10 prose-pre:rounded-none prose-pre:p-4
	">
		<data.component />
	</article>

	<!-- Footer - Micro -->
	<footer class="mt-16 pt-6 border-t border-border/10">
		<div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-[9px] font-mono uppercase tracking-widest text-muted-foreground/50">
			<p>
				Svelte 5 / SvelteKit / Agent Protocol
			</p>
			<a 
				href="https://github.com/mariozechner/pi-coding-agent" 
				target="_blank" 
				class="flex items-center gap-1 hover:text-primary transition-colors font-bold"
			>
				<span>Edit_Source</span>
				<ArrowUpRight class="size-2.5" />
			</a>
		</div>
	</footer>
</div>
