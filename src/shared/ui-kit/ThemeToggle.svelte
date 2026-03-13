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
	class="rounded-none border-border/50 bg-muted/20 backdrop-blur-sm"
	aria-label="Toggle theme"
>
	{#if mode.current === 'light'}
		<Sun class="size-4" />
	{:else}
		<Moon class="size-4" />
	{/if}
</Button.Root>
