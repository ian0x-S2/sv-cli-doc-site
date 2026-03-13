# Advanced Routing

## summary

SvelteKit supports rest parameters, optional parameters, matchers, route groups, and layout breaking. Use these to handle complex URL structures and layout hierarchies.

## rules

- rest parameters [...rest] match zero or more segments
- optional parameters [[param]] match zero or one segment — cannot follow a rest parameter
- matchers [param=type] validate parameter values — defined in src/params/
- route groups (group) affect layout inheritance without changing URLs
- +page@segment.svelte and +layout@segment.svelte break out of layout hierarchy
- more specific routes have higher priority — static > matched > dynamic > rest
- special characters in routes use hexadecimal [x+nn] or Unicode [u+nnnn] escape sequences

## related

- routing-advanced-params.md
- routing-advanced-matchers.md
- routing-advanced-sorting.md
- routing-advanced-layouts.md
- routing-advanced-encoding.md
