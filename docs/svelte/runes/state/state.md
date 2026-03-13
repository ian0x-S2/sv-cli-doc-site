# $state

## summary

Creates reactive state in Svelte. The variable behaves like a normal JavaScript value but automatically triggers UI updates when mutated.

## rules

- primitives behave like normal variables
- arrays and plain objects become reactive proxies
- mutating the value automatically updates the UI
- no special API is required to modify the state

## examples

```svelte
<script>
	let count = $state(0);
</script>

<button onclick={() => count++}>
	clicks: {count}
</button>
```

## related

- state-deep-reactivity.md
- state-passing-values.md
- state-modules.md
