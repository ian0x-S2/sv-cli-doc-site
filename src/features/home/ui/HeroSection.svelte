<script lang="ts">
	import * as Button from '$lib/components/ui/button';
	import { ArrowRight, Github } from '@lucide/svelte';
	import { ThemeToggle } from '../../../shared/ui-kit';
</script>

<div class="fixed top-6 right-6 z-50">
	<ThemeToggle />
</div>

<section
	class="relative flex min-h-[60vh] flex-col items-center justify-center overflow-hidden py-24 text-center"
>
	<!-- Futuristic Grid Background - More subtle -->
	<div
		class="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--color-border)/0.1_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)/0.1_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
	></div>

	<div class="relative z-10 container mx-auto px-4">
		<div class="mb-6 flex justify-center">
			<div
				class="inline-flex items-center border border-border/40 bg-muted/20 px-2 py-0.5 font-mono text-[9px] tracking-tight backdrop-blur-sm"
			>
				<span class="mr-2 inline-block size-1 animate-pulse rounded-full bg-primary"></span>
				<span class="text-muted-foreground uppercase">Status: Production Ready v1.0.0</span>
			</div>
		</div>

		<h1
			class="mb-6 text-3xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl"
		>
			The <span class="text-primary/90 font-mono italic">next-gen</span> docs system
		</h1>

		<p
			class="mx-auto mb-10 max-w-xl text-base text-balance text-muted-foreground/80 sm:text-lg"
		>
			A minimalist, agent-friendly documentation framework. Built for SvelteKit, 
			precision-engineered for humans and machines.
		</p>

		<div class="flex flex-col items-center justify-center gap-3 sm:flex-row">
			<Button.Root size="sm" class="h-9 rounded-none px-6 font-mono text-xs tracking-tight" href="/docs/svelte/runes/state">
				Explore Docs
				<ArrowRight class="ml-2 size-3" />
			</Button.Root>

			<Button.Root
				variant="outline"
				size="sm"
				class="h-9 rounded-none border-border/40 px-6 font-mono text-xs tracking-tight backdrop-blur-sm hover:bg-muted/30"
				href="https://github.com"
			>
				<Github class="mr-2 size-3" />
				Source
			</Button.Root>
		</div>
	</div>

	<!-- Bottom decorative line - thinner -->
	<div class="absolute bottom-0 h-[0.5px] w-full bg-linear-to-r from-transparent via-border/50 to-transparent"></div>
</section>
