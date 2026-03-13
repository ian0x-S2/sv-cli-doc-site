# <svelte:body>

## summary

Attaches event listeners to document.body. Use for events that do not fire on window, like mouseenter and mouseleave. Also supports actions.

## rules

- must appear at the top level of the component — not inside blocks or elements

## examples

```svelte
<svelte:body onmouseenter={handleMouseenter} onmouseleave={handleMouseleave} use:someAction />
```

## related

- svelte-window.md
- svelte-document.md
