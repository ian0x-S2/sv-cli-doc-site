# mount

## summary

Instantiates a component and mounts it to a target DOM element. Multiple components can be mounted per page.

## rules

- effects, onMount callbacks, and actions do not run during mount
- use flushSync() after mount to force pending effects to run (e.g. in tests)
- replaces new App(...) from Svelte 4

## examples

```js
import { mount } from 'svelte';
import App from './App.svelte';

const app = mount(App, {
	target: document.querySelector('#app'),
	props: { some: 'property' }
});
```

## pitfalls

- effects do not run synchronously during mount — call flushSync() if you need them immediately

## related

- unmount.md
- hydrate.md
- on-mount.md
