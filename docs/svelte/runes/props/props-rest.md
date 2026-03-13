# Rest Props

## summary

A rest property captures all props not explicitly destructured.

## rules

- use spread/rest syntax in destructuring
- useful for forwarding unknown props to child elements

## examples

```js
let { a, b, c, ...others } = $props();
```

## related

- props.md
