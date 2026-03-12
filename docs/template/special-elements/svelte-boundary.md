# <svelte:boundary>

## summary
Walls off a section of the component tree to handle async loading states and render-time errors. Available since Svelte 5.3.0.

## rules
- pending snippet shows on first creation until all await expressions inside resolve
- pending does not show for subsequent async updates — use $effect.pending() for those
- failed snippet renders when an error is thrown inside the boundary
- onerror handler is called with (error, reset) — useful for error reporting or external state
- existing content is removed when an error is handled
- errors in event handlers, setTimeout, or async work outside rendering are NOT caught
- errors inside onerror bubble to the nearest parent boundary
- on SSR, boundaries have no effect by default — use transformError to control this

## examples
Pending state:
```svelte
<svelte:boundary>
  <p>{await delayed('hello!')}</p>

  {#snippet pending()}
    <p>loading...</p>
  {/snippet}
</svelte:boundary>
```

Error handling with reset:
```svelte
<svelte:boundary>
  <FlakyComponent />

  {#snippet failed(error, reset)}
    <button onclick={reset}>oops! try again</button>
  {/snippet}
</svelte:boundary>
```

External error state via onerror:
```svelte
<script>
  let error = $state(null)
  let reset = $state(() => {})

  function onerror(e, r) {
    error = e
    reset = r
  }
</script>

<svelte:boundary {onerror}>
  <FlakyComponent />
</svelte:boundary>

{#if error}
  <button onclick={() => { error = null; reset() }}>try again</button>
{/if}
```

SSR with transformError:
```js
const { head, body } = await render(App, {
  transformError: (error) => {
    console.error(error)
    return { message: 'An error occurred!' }
  }
})
```

## pitfalls
- transformError return value must be JSON-stringifiable — it is serialized for hydration
- sensitive error info (message, stack) should be redacted before returning from transformError
- if transformError throws, render() fails entirely

## related
- async.md
- async-loading.md
- async-ssr.md
- effect-pending.md
- render.md
