# `{#each}`

## summary

Iterates over arrays, array-like objects, or iterables (Map, Set). Supports index, keys, destructuring, and an else branch for empty lists.

## rules

- accepts arrays, array-like objects (anything with length), and iterables
- null or undefined is treated as an empty array
- index is available as the second binding
- provide a key expression to help Svelte track items efficiently
- keys should be strings or numbers
- supports destructuring and rest patterns in the item binding
- omit the as clause to repeat a block n times without an item reference
- `{:else}` renders when the list is empty

## examples

Basic:

```svelte
{#each items as item}
	<li>{item.name} x {item.qty}</li>
{/each}
```

With index:

```svelte
{#each items as item, i}
	<li>{i + 1}: {item.name} x {item.qty}</li>
{/each}
```

With key:

```svelte
{#each items as item (item.id)}
	<li>{item.name} x {item.qty}</li>
{/each}
```

With destructuring and key:

```svelte
{#each items as { id, name, qty }, i (id)}
	<li>{i + 1}: {name} x {qty}</li>
{/each}
```

With rest pattern:

```svelte
{#each objects as { id, ...rest }}
	<li><span>{id}</span><MyComponent {...rest} /></li>
{/each}
```

Repeat n times without item:

```svelte
{#each { length: 8 }, rank}
	<div>{rank}</div>
{/each}
```

With else:

```svelte
{#each todos as todo}
	<p>{todo.text}</p>
{:else}
	<p>No tasks today!</p>
{/each}
```

## pitfalls

- omitting a key causes Svelte to add/remove items at the end instead of moving them, which can break component state
- using objects as keys is allowed but risks identity loss when objects change — prefer string or number ids

## related

- if.md
- key.md
