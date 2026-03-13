# bind: — Input Elements

## summary

Covers bind:value, bind:checked, bind:indeterminate, bind:group, and bind:files for input elements.

## rules

- bind:value on number/range inputs coerces value to number
- empty or invalid number input yields undefined
- bind:checked for checkboxes
- bind:indeterminate for indeterminate checkbox state
- bind:group for radio (mutually exclusive) and checkbox groups (populates array)
- bind:group only works within the same Svelte component
- bind:files requires a FileList object — use DataTransfer to construct one
- defaultValue and defaultChecked (since 5.6.0) restore values on form reset

## examples

Text input:

```svelte
<input bind:value={message} />
```

Number input:

```svelte
<input type="number" bind:value={a} min="0" max="10" />
```

Checkbox:

```svelte
<input type="checkbox" bind:checked={accepted} />
```

Indeterminate:

```svelte
<input type="checkbox" bind:checked bind:indeterminate />
```

Radio group:

```svelte
<input type="radio" bind:group={tortilla} value="Plain" />
```

Checkbox group:

```svelte
<input type="checkbox" bind:group={fillings} value="Rice" />
```

File input:

```svelte
<input type="file" bind:files />
```

Clear files:

```js
files = new DataTransfer().files;
```

## pitfalls

- do not use bind:checked for radio inputs — use bind:group instead
- FileList cannot be constructed directly — always use DataTransfer
- leave bind:files uninitialized to avoid SSR errors with DataTransfer

## related

- bind.md
- bind-select.md
