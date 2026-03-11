# Custom Animation Functions

## summary
Animation functions receive the node, a from/to DOMRect object, and params. Return css or tick to define the animation behavior.

## rules
- function signature: (node, { from, to }, params) => animation object
- from and to are DOMRects describing element position before and after reorder
- return css: (t, u) => string for CSS-based animations — preferred, runs off main thread
- return tick: (t, u) => void for DOM manipulation during animation
- t runs 0→1, u = 1 - t, both after easing is applied
- prefer css over tick to avoid jank on slower devices

## examples
CSS-based:
```js
function whizz(node, { from, to }, params) {
  const dx = from.left - to.left
  const dy = from.top - to.top
  const d = Math.sqrt(dx * dx + dy * dy)

  return {
    duration: Math.sqrt(d) * 120,
    easing: cubicOut,
    css: (t, u) => `transform: translate(${u * dx}px, ${u * dy}px) rotate(${t * 360}deg)`
  }
}
```

Tick-based:
```js
function whizz(node, { from, to }, params) {
  return {
    duration: 400,
    tick: (t, u) => Object.assign(node.style, {
      color: t > 0.5 ? 'Pink' : 'Blue'
    })
  }
}
```

Usage:
```svelte
{#each list as item, index (item)}
  <div animate:whizz>{item}</div>
{/each}
```

## pitfalls
- tick runs on the main thread — avoid for performance-sensitive animations

## related
- animate.md
- transition-custom.md
