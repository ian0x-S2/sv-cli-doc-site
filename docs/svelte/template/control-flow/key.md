# `{#key}`

## summary

Destroys and recreates its contents when the key expression changes. Forces component reinstantiation or replays transitions on value change.

## rules

- contents are fully destroyed and recreated on expression change
- components inside are reinstantiated and reinitialised
- useful for replaying transitions when a value changes

## examples

Force component reinstantiation:

```svelte
{#key value}
	<Component />
{/key}
```

Replay transition on change:

```svelte
{#key value}
	<div transition:fade>{value}</div>
{/key}
```

## use-cases

- resetting component state when a prop changes
- replaying enter transitions on value change

## pitfalls

- avoid using key blocks unnecessarily — they destroy and recreate DOM on every change

## related

- each.md
- if.md
