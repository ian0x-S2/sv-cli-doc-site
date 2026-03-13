# Async Components (Experimental)

## summary

Allows await expressions inside component script, $derived, and markup. Requires experimental.async compiler option. Available since Svelte 5.36. Flag will be removed in Svelte 6.

## rules

- opt in via compilerOptions.experimental.async in svelte.config.js
- await can be used at script top level, inside $derived, and inside markup
- UI does not update until async work completes — no inconsistent intermediate states
- fast updates can overtake slow ones
- parallel await expressions in markup run concurrently
- sequential awaits inside script or async functions run like normal JS
- independent $derived expressions update independently after first run
- errors bubble to the nearest svelte:boundary
- $effect.pre and beforeUpdate run after block effects when experimental.async is true

## examples

Enable in config:

```js
export default {
	compilerOptions: {
		experimental: { async: true }
	}
};
```

Await in markup:

```svelte
<p>{a} + {b} = {await add(a, b)}</p>
```

Parallel execution:

```svelte
<p>{await one()}</p><p>{await two()}</p>
```

Async $derived:

```js
let a = $derived(await one());
let b = $derived(await two());
```

## pitfalls

- sequential awaits in markup that could run in parallel trigger an await_waterfall warning — refactor to independent expressions
- experimental.async changes effect execution order — block effects run before $effect.pre in the same component

## related

- async-loading.md
- async-ssr.md
- async-fork.md
- svelte-boundary.md
- effect-pending.md
