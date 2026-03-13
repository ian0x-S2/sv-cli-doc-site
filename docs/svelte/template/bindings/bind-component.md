# bind: — Component Props

## summary

Binds to a component prop so changes inside the component flow back to the parent. Requires the prop to be declared with $bindable.

## rules

- prop must be declared with $bindable() in the child component
- declaring a prop as bindable means it can be bound, not that it must be
- fallback value on $bindable only applies when the prop is not bound
- if prop is bound and has a fallback, parent must provide a value other than undefined

## examples

Child declaring bindable prop:

```svelte
<script>
	let { bindableProperty = $bindable() } = $props();
</script>
```

Parent binding:

```svelte
<Keypad bind:value={pin} />
```

With fallback:

```svelte
let {(bindableProperty = $bindable('fallback value'))} = $props()
```

## pitfalls

- binding a prop with a fallback and passing undefined from the parent throws a runtime error

## related

- bind.md
- bindable.md
