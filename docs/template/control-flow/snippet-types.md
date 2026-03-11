# Typing Snippets

## summary
Snippets implement the Snippet interface from 'svelte'. Type arguments are tuples matching the snippet's parameters.

## rules
- import Snippet from 'svelte' for typing
- type argument is a tuple of parameter types
- use generics to link snippet parameter types to other props

## examples
Basic typing:
```svelte
<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    data: any[]
    children: Snippet
    row: Snippet<[any]>
  }

  let { data, children, row }: Props = $props()
</script>
```

With generics:
```svelte
<script lang="ts" generics="T">
  import type { Snippet } from 'svelte'

  let {
    data,
    children,
    row
  }: {
    data: T[]
    children: Snippet
    row: Snippet<[T]>
  } = $props()
</script>
```

## related
- snippet.md
- snippet-props.md
- props-types.md
