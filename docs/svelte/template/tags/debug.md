# `{@debug}`

## summary

Logs specific variables to the console whenever they change and pauses execution when devtools are open. Alternative to console.log.

## rules

- accepts a comma-separated list of variable names only
- arbitrary expressions are not allowed
- {@debug} with no arguments triggers a debugger statement on any state change

## examples

Valid:

```svelte
{@debug user}
{@debug user1, user2, user3}
```

Invalid:

```svelte
{@debug user.firstname}
{@debug myArray[0]}
{@debug !isReady}
{@debug typeof user === 'object'}
```

Trigger on any state change:

```svelte
{@debug}
```

## pitfalls

- only variable names are accepted — member expressions and computed values will not compile

## related

- inspect.md
