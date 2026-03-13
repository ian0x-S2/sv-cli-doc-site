# bind: — Dimensions

## summary

All visible elements support readonly dimension bindings measured via ResizeObserver.

## rules

- available bindings: clientWidth, clientHeight, offsetWidth, offsetHeight, contentRect, contentBoxSize, borderBoxSize, devicePixelContentBoxSize
- all are readonly — use function binding with null getter if you need a callback
- inline elements cannot be observed — change display to inline-block first
- CSS transforms do not trigger ResizeObserver callbacks

## examples

```svelte
<div bind:offsetWidth={width} bind:offsetHeight={height}>
	<Chart {width} {height} />
</div>
```

With callback:

```svelte
<div bind:clientWidth={null, redraw}></div>
```

## pitfalls

- display:inline elements are not observable by ResizeObserver

## related

- bind.md
