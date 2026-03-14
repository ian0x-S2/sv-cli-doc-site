<script lang="ts">
	import { setMode, mode } from 'mode-watcher';
	import * as Button from '$lib/components/ui/button';
	import { Sun, Moon } from '@lucide/svelte';

	function toggleMode() {
		if (mode.current === 'light') {
			setMode('dark');
		} else {
			setMode('light');
		}
	}
</script>

<Button.Root
	variant="outline"
	size="icon"
	onclick={toggleMode}
	class="size-8 rounded-none border-border/30 bg-muted/10 backdrop-blur-sm hover:bg-muted/30"
	aria-label="Toggle theme"
>
	{#if mode.current === 'light'}
		<Sun class="size-3.5" />
	{:else}
		<Moon class="size-3.5" />
	{/if}
</Button.Root>
