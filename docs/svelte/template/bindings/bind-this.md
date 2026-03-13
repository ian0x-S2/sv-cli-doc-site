# bind:this

## summary

Gets a reference to a DOM node or component instance. Value is undefined until the component mounts.

## rules

- read bind:this inside an effect or event handler, not during component initialisation
- works on both elements and components
- on components, exposes exported functions and values on the instance object

## examples

DOM element:

```svelte
<script>
	let canvas;

	$effect(() => {
		const ctx = canvas.getContext('2d');
		drawStuff(ctx);
	});
</script>

<canvas bind:this={canvas}></canvas>
```

Component instance:

```svelte
<ShoppingCart bind:this={cart} />
<button onclick={() => cart.empty()}>Empty cart</button>
```

## pitfalls

- value is undefined during component initialisation — never read it outside an effect or event handler

## related

- bind.md
- effect.md
