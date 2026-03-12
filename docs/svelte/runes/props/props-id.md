# $props.id()

## summary

Generates an ID unique to the current component instance. Consistent between server and client during hydration.

## rules

- call $props.id() once per component instance
- use to link elements via for, aria-labelledby, or similar attributes
- value is stable across SSR and hydration

## examples

```svelte
<script>
	const uid = $props.id();
</script>

<form>
	<label for="{uid}-firstname">First Name:</label>
	<input id="{uid}-firstname" type="text" />

	<label for="{uid}-lastname">Last Name:</label>
	<input id="{uid}-lastname" type="text" />
</form>
```

## use-cases

- accessible form labels
- aria attribute linking
- any element that requires a unique stable ID

## related

- props.md
