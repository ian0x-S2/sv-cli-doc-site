# $state.eager

## summary

Forces the UI to update immediately when a state value changes, bypassing synchronized updates.

## rules

- normally Svelte batches updates
- eager forces immediate evaluation
- should be used sparingly

## examples

```svelte
<nav>
	<a href="/" aria-current={$state.eager(pathname) === '/' ? 'page' : null}> home </a>
</nav>
```

## use-cases

- instant navigation feedback
- UI updates during async loading

## related

- state.md
