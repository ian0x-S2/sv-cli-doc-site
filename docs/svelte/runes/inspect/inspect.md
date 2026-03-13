# $inspect

## summary

Logs reactive state to the console whenever it changes. Deeply tracks objects and arrays. Development only — becomes a noop in production.

## rules

- accepts multiple arguments
- tracks reactive state deeply
- logs on init and on every update
- prints a stack trace on updates to help locate the source of a change
- does nothing in production builds

## examples

```svelte
<script>
	let count = $state(0);
	let message = $state('hello');

	$inspect(count, message);
</script>
```

## related

- inspect-with.md
- inspect-trace.md
- effect.md
