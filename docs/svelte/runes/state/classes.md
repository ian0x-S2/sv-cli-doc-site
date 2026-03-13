# $state in Classes

## summary

Class instances are not proxied automatically, but `$state` can be used inside class fields or constructors to create reactive properties.

## rules

- classes themselves are not proxied
- `$state` can be assigned to class fields
- `$state` can be assigned inside constructors
- compiler converts these fields into getter/setter methods

## examples

```js
class Todo {
	done = $state(false);

	constructor(text) {
		this.text = $state(text);
	}

	reset() {
		this.text = '';
		this.done = false;
	}
}
```

## pitfalls

- Passing class methods directly to event handlers can break this.

```svelte
<button onclick={todo.reset}>
```

Fix using an arrow function:

```svelte
<button onclick={() => todo.reset()}>
```

## related

- state.md
