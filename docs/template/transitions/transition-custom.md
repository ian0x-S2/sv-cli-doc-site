# Custom Transition Functions

## summary
Transitions can use custom functions returning an object with animation properties. Use css for off-thread animations or tick for DOM manipulation during the transition.

## rules
- function signature: (node, params, options) => transition object
- return css: (t, u) => string for CSS-based animations — preferred, runs off main thread
- return tick: (t, u) => void for DOM manipulation during transition
- t runs 0→1 on in transitions, 1→0 on out transitions
- t is the value after easing is applied, u = 1 - t
- options.direction is 'in', 'out', or 'both'
- returning a function instead of an object defers to next microtask — enables crossfade coordination
- prefer css over tick when possible to avoid jank

## examples
CSS-based custom transition:
```js
function whoosh(node, params) {
  const existingTransform = getComputedStyle(node).transform.replace('none', '')

  return {
    delay: params.delay || 0,
    duration: params.duration || 400,
    easing: params.easing || elasticOut,
    css: (t, u) => `transform: ${existingTransform} scale(${t})`
  }
}
```

Tick-based custom transition:
```js
function typewriter(node, { speed = 1 }) {
  const text = node.textContent
  const duration = text.length / (speed * 0.01)

  return {
    duration,
    tick: (t) => {
      node.textContent = text.slice(0, ~~(text.length * t))
    }
  }
}
```

Usage:
```svelte
<div in:whoosh>whooshes in</div>
<p in:typewriter={{ speed: 1 }}>types in</p>
```

## pitfalls
- tick runs on the main thread — avoid for performance-sensitive transitions
- custom transitions that throw errors will break the block rendering

## related
- transition.md
