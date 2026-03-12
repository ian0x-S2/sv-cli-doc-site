# tick

## summary
Returns a promise that resolves after pending state changes have been applied to the DOM. Use when you need to read or act on the updated DOM after a state change.

## rules
- returns a Promise — must be awaited or chained with .then()
- resolves in the next microtask if no state changes are pending

## examples
```svelte
<script>
  import { tick } from 'svelte'

  $effect.pre(() => {
    tick().then(() => {
      console.log('DOM updated')
    })
  })
</script>
```

## related
- on-mount.md
- effect-pre.md
- async-loading.md
