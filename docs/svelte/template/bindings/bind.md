# bind:

## summary

Allows data to flow from child to parent. Binds an element property or component prop to a variable that updates in both directions.

## rules

- syntax is bind:property={expression} where expression is an lvalue
- if property name matches variable name, expression can be omitted
- most bindings are two-way — changes flow in both directions
- readonly bindings can only be read, not set
- Svelte creates an event listener to update the bound value — existing listeners fire before the value updates
- to bind component props, the prop must be declared with $bindable

## examples

Basic shorthand:

```svelte
<input bind:value />
```

With expression:

```svelte
<input bind:value={message} />
```

Function binding with validation (available since 5.9.0):

```svelte
<input bind:value={() => value, (v) => (value = v.toLowerCase())} />
```

Readonly dimension binding with function:

```svelte
<div bind:clientWidth={null, redraw}></div>
```

## related

- bind-input.md
- bind-select.md
- bind-media.md
- bind-dimensions.md
- bind-this.md
- bind-component.md
- bindable.md
