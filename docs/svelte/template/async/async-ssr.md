# Async Server-Side Rendering

## summary

Svelte supports async SSR by awaiting the render() function. Boundaries with pending snippets render the pending content during SSR while awaits outside boundaries resolve fully before returning.

## rules

- await the render() return value to support async SSR
- pending snippet inside svelte:boundary renders during SSR, rest of boundary content is ignored
- await expressions outside boundaries with pending snippets resolve fully before render() returns
- frameworks like SvelteKit handle this automatically

## examples

```js
import { render } from 'svelte/server';
import App from './App.svelte';

const { head, body } = await render(App);
```

## related

- async.md
- async-loading.md
- svelte-boundary.md
