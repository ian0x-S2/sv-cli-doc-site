# render

## summary

Server-only function that renders a component to HTML strings. Returns body and head properties for use in SSR responses.

## rules

- only available on the server
- requires compiling with the server option
- import from svelte/server, not svelte
- returns { body, head } — insert into corresponding HTML sections

## examples

```js
import { render } from 'svelte/server';
import App from './App.svelte';

const { body, head } = render(App, {
	props: { some: 'property' }
});
```

## related

- hydrate.md
- async-ssr.md
