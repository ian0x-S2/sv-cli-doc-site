# .svelte.js and .svelte.ts Files

## summary

Regular JS/TS modules that support runes. Use for reusable reactive logic or shared reactive state across the app.

## rules

- behave like normal JS/TS modules except runes are available
- cannot export reassigned state — only object mutations are reactive across modules
- Svelte 5+ only — this concept did not exist in Svelte 4

## examples

Shared reactive state:

```js
// counter.svelte.js
export const counter = $state({ count: 0 });

export function increment() {
	counter.count += 1;
}
```

Reusable reactive logic:

```js
// useMousePosition.svelte.js
export function useMousePosition() {
	let x = $state(0);
	let y = $state(0);

	$effect(() => {
		function handler(e) {
			x = e.clientX;
			y = e.clientY;
		}
		window.addEventListener('mousemove', handler);
		return () => window.removeEventListener('mousemove', handler);
	});

	return {
		get x() {
			return x;
		},
		get y() {
			return y;
		}
	};
}
```

## pitfalls

- exporting a reassigned primitive breaks reactivity for consumers — use object mutation or getter pattern instead

## related

- module-sharing.md
- state.md
- effect.md
