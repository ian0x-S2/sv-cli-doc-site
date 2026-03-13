# <svelte:window>

## summary

Attaches event listeners and bindings to the window object. Automatically removes listeners on component destroy. Safe for SSR.

## rules

- must appear at the top level of the component — not inside blocks or elements
- use for window events without manual addEventListener/removeEventListener
- most bindings are readonly except scrollX and scrollY
- do not rely on initial binding values to scroll — use scrollTo() in $effect instead

## examples

Event listener:

```svelte
<svelte:window onkeydown={(e) => alert(`pressed ${e.key}`)} />
```

Binding:

```svelte
<svelte:window bind:scrollY={y} />
```

Scroll on mount:

```svelte
<script>
	$effect(() => scrollTo(0, savedPosition));
</script>

<svelte:window bind:scrollY={y} />
```

## bindings

Two-way: scrollX, scrollY

Readonly: innerWidth, innerHeight, outerWidth, outerHeight, online, devicePixelRatio

## pitfalls

- changing scrollX or scrollY bindings after mount causes scrolling — initial value is ignored to avoid accessibility issues

## related

- svelte-document.md
- svelte-body.md
- bind.md
