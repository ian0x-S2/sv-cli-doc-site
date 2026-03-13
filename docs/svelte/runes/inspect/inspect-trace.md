# $inspect.trace

## summary

Traces which reactive state caused the surrounding effect or derived to rerun. Development only. Added in v5.14.

## rules

- must be the first statement inside the function body
- only works inside $effect or $derived
- accepts an optional label string as first argument
- does nothing in production builds

## examples

```svelte
<script>
	import { doSomeWork } from './elsewhere';

	$effect(() => {
		$inspect.trace();
		doSomeWork();
	});
</script>
```

With label:

```js
$inspect.trace('my effect');
```

## pitfalls

- placing $inspect.trace anywhere other than the first statement produces incorrect traces

## related

- inspect.md
- effect.md
- derived.md
