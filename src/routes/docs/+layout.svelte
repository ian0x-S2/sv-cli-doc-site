<script lang="ts">
	import DocsSidebar from '../../features/docs/ui/DocsSidebar.svelte';
	import { ThemeToggle } from '../../shared/ui-kit';
	import * as Sheet from '../../lib/components/ui/sheet/index.js';
	import * as Button from '../../lib/components/ui/button/index.js';
	import { Menu } from '@lucide/svelte';

	let { children } = $props();
	let isMobileOpen = $state(false);
</script>

<div class="flex min-h-screen bg-background text-foreground">
	<!-- Desktop Sidebar -->
	<div class="hidden lg:block w-56 border-r border-border/10 sticky top-0 h-screen overflow-hidden">
		<DocsSidebar />
	</div>

	<!-- Mobile Sidebar (Sheet) -->
	<div class="lg:hidden">
		<Sheet.Root bind:open={isMobileOpen}>
			<Sheet.Content side="left" class="w-64 p-0 overflow-hidden border-r border-border/10">
				<DocsSidebar />
			</Sheet.Content>
		</Sheet.Root>
	</div>

	<div class="flex-1 flex flex-col min-w-0">
		<header
			class="flex h-12 items-center justify-between lg:justify-end border-b border-border/10 px-4 lg:px-6 sticky top-0 bg-background/60 backdrop-blur-md z-30"
		>
			<div class="lg:hidden">
				<Button.Root
					variant="ghost"
					size="icon"
					onclick={() => (isMobileOpen = true)}
					class="size-8 rounded-none border border-border/20 hover:bg-muted/10"
				>
					<Menu class="size-3.5" />
				</Button.Root>
			</div>

			<div class="flex items-center gap-3">
				<ThemeToggle />
			</div>
		</header>

		<main class="flex-1 w-full max-w-4xl mx-auto px-4 lg:px-12 py-16 overflow-x-hidden">
			<div class="w-full overflow-hidden prose-pre:max-w-full prose-pre:overflow-x-auto">
				{@render children()}
			</div>
		</main>
	</div>
</div>
