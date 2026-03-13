# bind: — Select Elements

## summary

Binds the selected value of a select element. Supports any value type, multiple selection, and default selection.

## rules

- bind:value corresponds to the value property of the selected option
- option values can be any type, not just strings
- select multiple produces an array of selected values
- if option value matches its text content, the value attribute can be omitted
- add selected attribute to an option to set a default — restores on form reset
- binding takes precedence over selected attribute on initial render unless binding is undefined

## examples

Single select:

```svelte
<select bind:value={selected}>
	<option value={a}>a</option>
	<option value={b} selected>b</option>
</select>
```

Multiple select:

```svelte
<select multiple bind:value={fillings}>
	<option>Rice</option>
	<option>Beans</option>
</select>
```

## related

- bind.md
- bind-input.md
