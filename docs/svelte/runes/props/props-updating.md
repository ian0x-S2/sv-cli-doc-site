# Updating Props

## summary

Props are reactive and update in the child when the parent changes them. Children can temporarily reassign props but must not mutate them.

## rules

- prop references update automatically when parent changes them
- children may reassign props temporarily
- do not mutate props — use callback props or $bindable instead
- mutating a plain object prop has no effect
- mutating a $state proxy prop triggers an ownership_invalid_mutation warning

## examples

Child temporarily overriding a prop:

```svelte
<script>
	let { count } = $props();
</script>

<button onclick={() => (count += 1)}>
	clicks (child): {count}
</button>
```

Mutation with no effect (plain object):

```js
// has no effect
object.count += 1;
```

Mutation with warning ($state proxy):

```js
// triggers ownership_invalid_mutation warning
object.count += 1;
```

## pitfalls

- mutating props you do not own causes runtime warnings and unpredictable behavior
- fallback values are not proxies — mutations on them never cause updates

## related

- props.md
- props-fallback.md
- bindable.md
