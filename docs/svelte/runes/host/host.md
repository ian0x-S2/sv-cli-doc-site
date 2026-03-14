# `$host`

## summary

Provides access to the host element when a component is compiled as a custom element. Used to dispatch custom events or interact with the DOM host node.

## rules

- only available when the component is compiled as a custom element
- call `$host()` to get the host element reference
- use `svelte:options customElement` to declare the component as a custom element

## examples

Dispatching custom events from a custom element:

```svelte
<!-- Stepper.svelte -->
<svelte:options customElement="my-stepper" />

<script>
	function dispatch(type) {
		$host().dispatchEvent(new CustomEvent(type));
	}
</script>

<button onclick={() => dispatch('decrement')}>decrement</button>
<button onclick={() => dispatch('increment')}>increment</button>
```

Consuming the custom element:

```svelte
<script>
	import './Stepper.svelte';

	let count = $state(0);
</script>

<my-stepper ondecrement={() => (count -= 1)} onincrement={() => (count += 1)}></my-stepper>

<p>count: {count}</p>
```

## use-cases

- dispatching custom events from custom elements
- accessing the host DOM node directly

## pitfalls

- `$host()` is undefined outside of custom element context
