# Progressive Enhancement with use:enhance

## summary
use:enhance progressively enhances forms to avoid full-page reloads while keeping functionality without JavaScript. Can be customised with a SubmitFunction callback.

## rules
- only works with method="POST" on forms targeting +page.server.js actions
- without a callback, mimics native browser behavior without full-page reloads
- default behavior: updates form prop and page.form, resets form, invalidates all data, handles redirects and errors
- providing a callback overrides default post-submission behavior — call update() or applyAction() to restore it
- use applyAction() to handle results manually regardless of submission origin
- when coexisting with +server.js, add x-sveltekit-action header to target +page.server.js

## examples
Basic:
```svelte
<script>
  import { enhance } from '$app/forms'
  import type { PageProps } from './$types'

  let { form }: PageProps = $props()
</script>

<form method="POST" use:enhance>
  ...
</form>
```

Custom callback:
```svelte
<form
  method="POST"
  use:enhance={({ formElement, formData, action, cancel }) => {
    // runs before submission
    // call cancel() to abort

    return async ({ result, update }) => {
      // runs after submission
      // call update() to trigger default behavior
      // or handle result manually
      if (result.type === 'redirect') {
        goto(result.location)
      } else {
        await applyAction(result)
      }
    }
  }}
>
```

Custom fetch handler (without use:enhance):
```svelte
<script>
  import { applyAction, deserialize } from '$app/forms'
  import { invalidateAll } from '$app/navigation'

  async function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget, event.submitter)

    const response = await fetch(event.currentTarget.action, {
      method: 'POST',
      body: data
    })

    const result = deserialize(await response.text())

    if (result.type === 'success') await invalidateAll()
    applyAction(result)
  }
</script>

<form method="POST" onsubmit={handleSubmit}>...</form>
```

## pitfalls
- use JSON.parse() is not enough to deserialize action results — always use deserialize() from $app/forms
- update() from the callback only updates form/page.form when submitting from the same page — use applyAction() for cross-page submissions

## related
- form-actions.md
- form-validation.md
- routing-server.md
