# hydrate

## summary

Like mount, but reuses existing SSR-rendered HTML inside the target and makes it interactive. Use after render() on the server.

## rules

- target must contain HTML produced by render() from svelte/server
- effects do not run during hydrate — use flushSync() if needed immediately after
- returns the component instance like mount

## examples

```js
import { hydrate } from 'svelte';
import App from './App.svelte';

const app = hydrate(App, {
	target: document.querySelector('#app'),
	props: { some: 'property' }
});
```

## pitfalls

- hydrating content not produced by Svelte's render() will cause mismatches

## related

- mount.md
- render.md
- async-ssr.md
