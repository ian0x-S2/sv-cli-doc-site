# Deep Reactivity

## summary

Arrays and plain objects passed to `$state` become deeply reactive proxies that track reads and writes to properties.

## rules

- objects and arrays are proxified recursively
- property mutations trigger granular UI updates
- new objects added to arrays are also proxified
- proxying stops when encountering non-plain objects (classes, custom prototypes)

## examples

```js
let todos = $state([{ done: false, text: 'add more todos' }]);

todos[0].done = !todos[0].done;

todos.push({
	done: false,
	text: 'eat lunch'
});
```

## pitfalls

- destructuring breaks reactivity because values are copied

```js
let { done } = todos[0];
todos[0].done = true; // does not update `done`
```

## related

- state.md
- state-snapshot.md
