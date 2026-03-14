# `$props`

## summary

Receives props passed from a parent component. Destructuring is the recommended pattern.

## rules

- use `$props()` to access all props
- destructure to access individual props
- props update reactively when the parent changes them
- do not mutate props unless they are `$bindable`

## examples

```svelte
<script>
	let { adjective } = $props();
</script>

<p>this component is {adjective}</p>
```

Passing props from parent:

```svelte
<MyComponent adjective="cool" />
```

## related

- props-fallback.md
- props-rest.md
- props-updating.md
- props-id.md
- props-types.md
