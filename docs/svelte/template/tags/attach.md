# `{@attach}`

## summary

Runs a function in an effect when an element mounts. Fully reactive — reruns when state read inside the attachment changes. Available in Svelte 5.29+.

## rules

- attachment function receives the element as its argument
- optionally return a cleanup function — runs before rerun or on element removal
- any state read inside the attachment becomes a dependency
- falsy values (false, undefined) are treated as no attachment
- an element can have any number of attachments
- when used on a component, attachment becomes a Symbol-keyed prop and is forwarded via spread

## examples

Basic:

```svelte
<div {@attach myAttachment}>...</div>

function myAttachment(element) {
  console.log(element.nodeName)
  return () => console.log('cleaning up')
}
```

Factory pattern (attachment with arguments):

```svelte
function tooltip(content) {
  return (element) => {
    const t = tippy(element, { content })
    return t.destroy
  }
}

<button {@attach tooltip(content)}>Hover me</button>
```

Inline:

```svelte
<canvas
	{@attach (canvas) => {
		const ctx = canvas.getContext('2d');
		$effect(() => {
			ctx.fillStyle = color;
			ctx.fillRect(0, 0, canvas.width, canvas.height);
		});
	}}
></canvas>
```

Conditional:

```svelte
<div {@attach enabled && myAttachment}>...</div>
```

Forwarding via spread in a wrapper component:

```svelte
<!-- Button.svelte -->
<script>
	let { children, ...props } = $props();
</script>

<button {...props}>{@render children?.()}</button>
```

## pitfalls

- attachment reruns on any state change in the factory expression or inside the function — use a getter function + child $effect to separate expensive setup from reactive updates:

```js
function foo(getBar) {
	return (node) => {
		veryExpensiveSetupWork(node);
		$effect(() => update(node, getBar()));
	};
}
```

- to use legacy actions with attachments, convert them with fromAction from svelte/attachments

## related

- effect.md
- render.md
- props-rest.md
