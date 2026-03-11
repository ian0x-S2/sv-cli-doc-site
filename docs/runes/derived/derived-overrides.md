# Overriding Derived Values

Derived values normally update from their dependencies.

They can be temporarily overridden via reassignment.

Example:

let likes = $derived(post.likes)

likes += 1

Useful for optimistic UI.

If the source updates later, the derived value will recompute.
