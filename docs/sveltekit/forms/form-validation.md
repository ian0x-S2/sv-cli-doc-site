# Form Validation and Redirects

## summary
Use fail() to return validation errors with a status code. Use redirect() to redirect after successful submission. Both are available from @sveltejs/kit.

## rules
- fail(status, data) returns form data back to the page with an error status
- data returned from fail must be JSON-serializable
- redirect() throws — do not use inside try/catch blocks
- access validation data via the form prop in the page component

## examples
Validation with fail:
```ts
import { fail, redirect } from '@sveltejs/kit'
import type { Actions } from './$types'

export const actions: Actions = {
  login: async ({ cookies, request, url }) => {
    const data = await request.formData()
    const email = data.get('email')
    const password = data.get('password')

    if (!email) return fail(400, { email, missing: true })

    const user = await db.getUser(email)
    if (!user || user.password !== db.hash(password)) {
      return fail(400, { email, incorrect: true })
    }

    cookies.set('sessionid', await db.createSession(user), { path: '/' })

    if (url.searchParams.has('redirectTo')) {
      redirect(303, url.searchParams.get('redirectTo')!)
    }

    return { success: true }
  }
}
```

Displaying errors in the form:
```svelte
<form method="POST" action="?/login">
  {#if form?.missing}<p class="error">Email is required</p>{/if}
  {#if form?.incorrect}<p class="error">Invalid credentials</p>{/if}

  <input name="email" type="email" value={form?.email ?? ''} />
  <input name="password" type="password" />
  <button>Log in</button>
</form>
```

## pitfalls
- do not return the password back to the page in fail() data — only safe fields like email
- do not use redirect() inside a try/catch block

## related
- form-actions.md
- form-enhance.md
