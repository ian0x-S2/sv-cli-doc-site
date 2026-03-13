# Context with Reactive State

## summary

Reactive state can be stored in context by passing a $state object. Mutations propagate reactively. Reassignment breaks the link.

## rules

- pass a $state object to setContext to share reactive state
- mutate properties on the object to trigger updates in consumers
- reassigning the variable instead of mutating breaks reactivity for all consumers
- Svelte warns when reassignment is detected

## examples

Setting reactive context:

```svelte
<script>
	import { setContext } from 'svelte';

	let counter = $state({ count: 0 });
	setContext('counter', counter);
</script>

<button onclick={() => (counter.count += 1)}>increment</button>
```

Correct reset:

```svelte
<button onclick={() => (counter.count = 0)}>reset</button>
```

Wrong reset — breaks the link:

```svelte
<button onclick={() => (counter = { count: 0 })}>reset</button>
```

## pitfalls

- reassigning the context variable disconnects all consumers from updates

## related

- context.md
- state.md
- deep-reactivity.md
