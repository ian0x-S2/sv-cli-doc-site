# style:

## summary

Shorthand directive for setting inline styles on elements. Takes precedence over style attributes, including !important.

## rules

- equivalent to setting style attribute directly
- value can be any expression
- shorthand form allowed when variable name matches property name
- use |important modifier to mark a style as important
- style: directives always take precedence over style attribute, even over !important

## examples

Basic:

```svelte
<div style:color="red">...</div>
```

Dynamic:

```svelte
<div style:color={myColor}>...</div>
```

Shorthand:

```svelte
<div style:color>...</div>
```

Multiple:

```svelte
<div style:color style:width="12rem" style:background-color={darkMode ? 'black' : 'white'}>...</div>
```

Important:

```svelte
<div style:color|important="red">...</div>
```

Precedence over style attribute:

```svelte
<div style:color="red" style="color: blue !important">This will be red</div>
```

## related

- class.md
