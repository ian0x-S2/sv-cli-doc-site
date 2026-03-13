# $effect

## summary

Runs a function when reactive state changes. Used for side effects that interact with the outside world.

## rules

- dependencies are automatically tracked from synchronous reads
- effects only run in the browser, not during SSR
- runs after the DOM is updated

## examples

```js
let size = $state(50);
let color = $state('#ff3e00');

$effect(() => {
	draw(color, size);
});
```

## use-cases

- DOM APIs
- canvas drawing
- third-party libraries
- network requests

## related

- effect-dependencies.md
- effect-teardown.md
- effect-lifecycle.md
- effect-anti-patterns.md
