# Props Fallback Values

## summary

Destructuring allows declaring fallback values used when the parent does not pass a prop or passes undefined.

## rules

- fallback values are declared via destructuring assignment
- fallback values are NOT turned into reactive state proxies
- mutations on fallback object values will not cause updates

## examples

```js
let { adjective = 'happy' } = $props();
```

Renaming props (required for invalid identifiers or reserved keywords):

```js
let { super: trouper = 'lights are gonna find me' } = $props();
```

## pitfalls

- fallback objects are plain values, not proxies — mutations have no effect

```svelte
<!-- has no effect if fallback is used -->
<button
	onclick={() => {
		object.count += 1;
	}}
>
	clicks: {object.count}
</button>
```

## related

- props.md
- props-updating.md
