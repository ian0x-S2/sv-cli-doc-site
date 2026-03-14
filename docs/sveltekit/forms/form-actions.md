# Form Actions

## summary

+page.server.js can export actions to handle POST requests from `<form>` elements. Works without JavaScript and can be progressively enhanced with `use:enhance`.

## rules

- actions always use POST — GET requests should never have side effects
- export a default action or named actions — not both
- named actions are invoked via ?/actionName query parameter
- action return data is available as the form prop on the page
- form prop data must be JSON-serializable
- after an action runs, load functions rerun unless a redirect occurs
- if handle modifies event.locals via cookies, update locals manually inside the action too

## examples

Default action:

```ts
// src/routes/login/+page.server.ts
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ cookies, request }) => {
		const data = await request.formData();
		const email = data.get('email');
		const password = data.get('password');
		// process login...
		return { success: true };
	}
};
```

Named actions:

```ts
export const actions: Actions = {
  login: async (event) => { ... },
  register: async (event) => { ... }
}
```

Form pointing to named action:

```svelte
<form method="POST" action="?/login">...</form>
```

Multiple actions on one form:

```svelte
<form method="POST" action="?/login">
	<button>Log in</button>
	<button formaction="?/register">Register</button>
</form>
```

Consuming form data in page:

```svelte
<script lang="ts">
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();
</script>

{#if form?.success}
	<p>Welcome back, {data.user.name}</p>
{/if}
```

## pitfalls

- cannot mix default and named actions in the same file
- named action query parameter persists in URL — a subsequent default POST would target the named action

## related

- form-validation.md
- form-enhance.md
- routing-server.md
- load.md
