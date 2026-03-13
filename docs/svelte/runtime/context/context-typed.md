# Type-Safe Context

## summary

createContext returns a typed getter/setter pair, eliminating the need for string keys and providing full type safety.

## rules

- import createContext from 'svelte'
- destructure into [getX, setX] pair
- no key required — identity is tracked internally
- works with mount, hydrate, and render for testing

## examples

Define context:

```ts
import { createContext } from 'svelte';

export const [getUserContext, setUserContext] = createContext<User>();
```

Use in components:

```svelte
<script>
	import { setUserContext } from './context';
	setUserContext({ name: 'Bob' });
</script>
```

Testing with wrapper:

```js
import { mount, unmount } from 'svelte';
import { setUserContext } from './context';
import MyComponent from './MyComponent.svelte';

test('MyComponent', () => {
	function Wrapper(...args) {
		setUserContext({ name: 'Bob' });
		return MyComponent(...args);
	}

	const component = mount(Wrapper, { target: document.body });
	expect(document.body.innerHTML).toBe('<h1>Hello Bob!</h1>');
	unmount(component);
});
```

## related

- context.md
