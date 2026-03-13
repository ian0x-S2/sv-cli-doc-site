# class and class:

## summary

Sets classes on elements. The class attribute accepts strings, objects, and arrays (via clsx). The class: directive conditionally toggles a single class.

## rules

- primitive values are treated as strings
- falsy values other than undefined/null are stringified — use undefined to omit the attribute
- object form: truthy keys are added as classes (since 5.16)
- array form: truthy values are combined, arrays and objects can be nested (since 5.16)
- class: directive toggles a class based on a boolean expression
- shorthand class:name allowed when variable name matches class name
- prefer class attribute over class: directive unless targeting older Svelte versions
- ClassValue type available from svelte/elements for type-safe class props (since 5.19)

## examples

Primitive:

```svelte
<div class={large ? 'large' : 'small'}>...</div>
```

Object:

```svelte
<div class={{ cool, lame: !cool }}>...</div>
```

Array:

```svelte
<div class={[faded && 'opacity-50 saturate-0', large && 'scale-200']}>...</div>
```

Combining with component props:

```svelte
<button {...props} class={['cool-button', props.class]}>
	{@render props.children?.()}
</button>
```

Type-safe class prop:

```svelte
<script lang="ts">
	import type { ClassValue } from 'svelte/elements';
	const props: { class: ClassValue } = $props();
</script>

<div class={['original', props.class]}>...</div>
```

class: directive:

```svelte
<div class:cool class:lame={!cool}>...</div>
```

class: shorthand:

```svelte
<div class:cool class:lame={!cool}>...</div>
```

## pitfalls

- falsy values like false and NaN are stringified as "false" — use undefined to omit the class attribute entirely
- class: directive is less composable than the class attribute — prefer class attribute in Svelte 5.16+

## related

- style.md
