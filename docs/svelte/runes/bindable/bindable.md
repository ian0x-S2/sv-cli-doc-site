# $bindable

## summary
Marks a prop as bindable, allowing data to flow from child back to parent. Also allows the child to mutate a state proxy received as a prop.

## rules
- use $bindable() to declare a prop as bindable
- parent uses bind: directive to opt into two-way binding
- parent does not have to use bind: — passing a normal prop still works
- fallback value can be passed to $bindable() for when no prop is provided
- do not overuse — prefer one-way data flow when possible

## examples
Child declaring a bindable prop:
```svelte
<script>
  let { value = $bindable(), ...props } = $props()
</script>

<input bind:value={value} {...props} />
```

Parent binding to it:
```svelte
<script>
  import FancyInput from './FancyInput.svelte'

  let message = $state('hello')
</script>

<FancyInput bind:value={message} />
<p>{message}</p>
```

With fallback value:
```js
let { value = $bindable('fallback'), ...props } = $props()
```

## pitfalls
- mutating props not declared with $bindable triggers an ownership_invalid_mutation warning
- overuse makes data flow unpredictable and components harder to maintain

## related
- props.md
- props-updating.md
- bind.md
