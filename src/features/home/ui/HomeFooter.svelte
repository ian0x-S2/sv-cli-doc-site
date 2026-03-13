<script lang="ts">
	import { Github } from '@lucide/svelte';
</script>

<footer class="border-t border-border/50 bg-background py-8">
	<div class="container mx-auto px-4">
		<div class="flex flex-col items-center justify-between gap-4 sm:flex-row">
			<div class="flex items-center gap-4">
				<span class="font-mono text-[10px] tracking-tight text-muted-foreground uppercase">
					&copy; 2026 Docs System
				</span>
				<span class="h-3 w-px bg-border/50"></span>
				<span class="font-mono text-[10px] tracking-tight text-muted-foreground uppercase">
					Agent Friendly
				</span>
			</div>

			<div class="flex items-center gap-6">
				<a
					href="https://github.com"
					class="text-muted-foreground transition-colors hover:text-foreground"
					aria-label="GitHub"
				>
					<Github class="size-4" />
				</a>
			</div>
		</div>
	</div>
</footer>
