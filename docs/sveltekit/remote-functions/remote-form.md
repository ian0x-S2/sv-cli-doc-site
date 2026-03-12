# form (remote)

## summary
Writes data to the server via HTML form submission. Works without JavaScript and progressively enhances when JS is available. Spread onto a <form> element.

## rules
- validate with a Standard Schema as first argument
- spread the result onto <form> to wire up method, action, and progressive enhancement
- use .fields.fieldName.as('text'|'number'|'checkbox'|'radio'|'select'|...) to get input attributes
- prefix field name with underscore to prevent value repopulation (e.g. _password)
- use .fields.fieldName.issues() to display validation errors
- use .validate() to trigger validation programmatically
- use .preflight(schema) for client-side pre-validation
- use .result to access ephemeral return value after submission
- use .enhance() to customize submission behavior
- use .for(id) to create isolated instances for repeated forms in a list
- form refreshes all queries by default after success — use single-flight mutations to be more precise

## examples
Define:
```ts
// data.remote.ts
import * as v from 'valibot'
import { form } from '$app/server'

export const createPost = form(
  v.object({
    title: v.pipe(v.string(), v.nonEmpty()),
    content: v.pipe(v.string(), v.nonEmpty())
  }),
  async ({ title, content }) => {
    // insert into db...
    redirect(303, `/blog/${slug}`)
  }
)
```

Basic usage:
```svelte
<form {...createPost}>
  <input {...createPost.fields.title.as('text')} />
  <textarea {...createPost.fields.content.as('text')}></textarea>
  <button>Publish</button>
</form>
```

With validation errors:
```svelte
<form {...createPost}>
  {#each createPost.fields.title.issues() as issue}
    <p class="error">{issue.message}</p>
  {/each}
  <input {...createPost.fields.title.as('text')} />
  <button>Publish</button>
</form>
```

With enhance:
```svelte
<form {...createPost.enhance(async ({ form, submit }) => {
  await submit()
  form.reset()
})}>
```

Single-flight mutation from server:
```ts
export const createPost = form(
  v.object({/* ... */}),
  async (data) => {
    // ...
    await getPosts().refresh()
    redirect(303, `/blog/${slug}`)
  }
)
```

Single-flight mutation from client:
```ts
await submit().updates(getPosts())
```

Optimistic update:
```ts
await submit().updates(
  getPosts().withOverride((posts) => [newPost, ...posts])
)
```

Sensitive fields:
```svelte
<input {...register.fields._password.as('password')} />
```

Multiple submit buttons:
```svelte
<button {...form.fields.action.as('submit', 'login')}>Login</button>
<button {...form.fields.action.as('submit', 'register')}>Register</button>
```

## pitfalls
- form is not automatically reset when using enhance — call form.reset() manually
- checkbox values are undefined when unchecked — use v.optional(v.boolean(), false)
- field names with special characters are not supported in nested notation

## related
- remote-functions.md
- remote-command.md
- form-actions.md
