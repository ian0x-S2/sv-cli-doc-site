# Props Type Safety

## summary

Props can be typed using TypeScript annotations or JSDoc to improve component discoverability and safety.

## rules

- annotate $props() destructuring with an inline type or interface
- use Snippet type from 'svelte' for snippet props
- native DOM element interfaces are available in svelte/elements

## examples

TypeScript inline:

```svelte
<script lang="ts">
	let { adjective }: { adjective: string } = $props();
</script>
```

TypeScript interface:

```svelte
<script lang="ts">
	interface Props {
		adjective: string;
	}

	let { adjective }: Props = $props();
</script>
```

JSDoc:

```svelte
<script>
	/** @type {{ adjective: string }} */
	let { adjective } = $props();
</script>
```

## related

- props.md
- snippet.md
