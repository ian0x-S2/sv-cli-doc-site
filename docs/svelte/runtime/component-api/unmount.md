# unmount

## summary

Unmounts a component previously created with mount or hydrate. Optionally plays outro transitions before removal.

## rules

- pass options.outro: true to play transitions before removal
- returns a Promise — resolves after transitions complete if outro is true, immediately otherwise

## examples

```js
import { mount, unmount } from 'svelte';
import App from './App.svelte';

const app = mount(App, { target: document.body });

unmount(app, { outro: true });
```

## related

- mount.md
- hydrate.md
- transition.md
