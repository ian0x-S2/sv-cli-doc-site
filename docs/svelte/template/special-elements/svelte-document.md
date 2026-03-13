# <svelte:document>

## summary

Attaches event listeners and bindings to the document object. Use for events that do not fire on window, like visibilitychange. Also supports attachments.

## rules

- must appear at the top level of the component — not inside blocks or elements
- all bindings are readonly

## examples

```svelte
<svelte:document onvisibilitychange={handleVisibilityChange} {@attach someAttachment} />
```

## bindings

Readonly: activeElement, fullscreenElement, pointerLockElement, visibilityState

## related

- svelte-window.md
- svelte-body.md
- attach.md
