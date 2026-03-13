<script lang="ts">
	import * as Button from '$lib/components/ui/button';
	import { ArrowRight, Github } from '@lucide/svelte';
	import { ThemeToggle } from '../../../shared/ui-kit';
</script>

<div class="fixed top-6 right-6 z-50">
	<ThemeToggle />
</div>

<section
	class="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden py-32 text-center"
>
	<!-- Futuristic Grid Background -->
	<div
		class="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--color-border)/0.2_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)/0.2_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"
	></div>

	<div class="relative z-10 container mx-auto px-4">
		<div class="mb-8 flex justify-center">
			<div
				class="inline-flex items-center rounded-full border border-border/50 bg-muted/30 px-3 py-1 font-mono text-[10px] tracking-tight backdrop-blur-md"
			>
				<span class="mr-2 inline-block size-1.5 animate-pulse rounded-full bg-primary"></span>
				<span class="text-muted-foreground uppercase">Svelte 5 Docs v1.0.0</span>
			</div>
		</div>

		<h1
			class="mb-8 text-5xl font-bold tracking-tight text-balance sm:text-7xl md:text-8xl lg:leading-[1.1]"
		>
			The <span class="text-primary italic">next-gen</span> docs system
		</h1>

		<p
			class="mx-auto mb-12 max-w-2xl text-lg text-balance text-muted-foreground sm:text-xl lg:text-2xl"
		>
			A minimal, agent-friendly documentation framework built for SvelteKit. Precision-engineered
			for humans and machines.
		</p>

		<div class="flex flex-col items-center justify-center gap-4 sm:flex-row">
			<Button.Root size="lg" class="rounded-none px-8 font-mono tracking-tight" href="/docs/svelte/runes/state">
				Explore Docs
				<ArrowRight class="ml-2 size-4" />
			</Button.Root>

			<Button.Root
				variant="outline"
				size="lg"
				class="rounded-none border-border/50 px-8 font-mono tracking-tight backdrop-blur-sm"
				href="https://github.com"
			>
				<Github class="mr-2 size-4" />
				Source
			</Button.Root>
		</div>
	</div>

	<!-- Bottom decorative line -->
	<div class="absolute bottom-0 h-px w-full bg-linear-to-r from-transparent via-border to-transparent"></div>
</section>
