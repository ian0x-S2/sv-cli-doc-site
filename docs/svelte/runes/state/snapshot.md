# $state.snapshot

## summary

Creates a static snapshot of a reactive `$state` proxy, returning a plain object instead of a Proxy.

## rules

- converts reactive state into non-proxy data
- useful when interacting with libraries that do not expect proxies

## examples

```svelte
<script>
	let counter = $state({ count: 0 });

	function onclick() {
		console.log($state.snapshot(counter));
	}
</script>
```

## use-cases

- logging
- structuredClone
- passing data to external libraries

## related

- state.md
