<script lang="ts">
	import { Github } from '@lucide/svelte';
</script>

<footer class="border-t border-border/10 bg-background py-12">
	<div class="container mx-auto px-4">
		<div class="flex flex-col items-center justify-between gap-6 sm:flex-row">
			<div class="flex items-center gap-4">
				<span class="font-mono text-[9px] font-medium tracking-tight text-muted-foreground/60 uppercase">
					&copy; 2026 Docs System
				</span>
				<div class="size-0.5 rounded-full bg-border/40"></div>
				<span class="font-mono text-[9px] font-medium tracking-tight text-muted-foreground/60 uppercase">
					Agent Native Protocol
				</span>
			</div>

			<div class="flex items-center gap-6">
				<a
					href="https://github.com"
					class="text-muted-foreground/50 transition-colors hover:text-foreground"
					aria-label="GitHub"
				>
					<Github class="size-3.5" />
				</a>
			</div>
		</div>
	</div>
</footer>
