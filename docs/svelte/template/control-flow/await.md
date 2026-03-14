# `{#await}`

## summary

Branches on the three states of a Promise — pending, fulfilled, and rejected. Blocks can be omitted depending on which states need rendering.

## rules

- pending block renders while the promise is unresolved
- `{:then}` block renders on fulfillment
- `{:catch}` block renders on rejection
- catch block can be omitted if rejection needs no UI
- pending block can be omitted if pending state needs no UI
- if expression is not a Promise, only `{:then}` renders
- during SSR only the pending block renders

## examples

Full form:

```svelte
{#await promise}
	<p>waiting...</p>
{:then value}
	<p>The value is {value}</p>
{:catch error}
	<p>Something went wrong: {error.message}</p>
{/await}
```

Without catch:

```svelte
{#await promise}
	<p>waiting...</p>
{:then value}
	<p>The value is {value}</p>
{/await}
```

Without pending:

```svelte
{#await promise then value}
	<p>The value is {value}</p>
{/await}
```

Error only:

```svelte
{#await promise catch error}
	<p>The error is {error}</p>
{/await}
```

Lazy component loading:

```svelte
{#await import('./Component.svelte') then { default: Component }}
	<Component />
{/await}
```

## use-cases

- async data fetching with loading and error states
- lazy loading components with import()

## pitfalls

- SSR only renders the pending block — ensure pending UI is meaningful for server-rendered pages

## related

- if.md
- effect-pending.md
