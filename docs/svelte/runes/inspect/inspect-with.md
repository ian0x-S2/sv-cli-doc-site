# $inspect(...).with

## summary
Replaces the default console.log with a custom callback. The callback receives the event type and the inspected values.

## rules
- callback first argument is 'init' or 'update'
- subsequent arguments are the values passed to $inspect
- useful for conditional breakpoints or custom logging

## examples
```svelte
<script>
  let count = $state(0)

  $inspect(count).with((type, count) => {
    if (type === 'update') {
      debugger
    }
  })
</script>
```

## use-cases
- conditional breakpoints
- custom logging
- filtering init vs update events

## related
- inspect.md
