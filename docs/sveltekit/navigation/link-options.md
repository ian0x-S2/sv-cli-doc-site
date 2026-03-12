# Link Options

## summary

data-sveltekit-\* attributes customize how SvelteKit handles link navigation. Can be applied to <a> elements or parent elements. Also apply to <form method="GET">.

## rules

- data-sveltekit-preload-data="hover|tap" — preloads data on hover or tap
- data-sveltekit-preload-code="eager|viewport|hover|tap" — preloads code only
- data-sveltekit-reload — forces full-page navigation, bypasses SvelteKit router
- data-sveltekit-replacestate — replaces history entry instead of pushing
- data-sveltekit-keepfocus — retains focus on current element after navigation
- data-sveltekit-noscroll — prevents scroll reset after navigation
- set any attribute to "false" to disable it within a child element
- all preloading is disabled when navigator.connection.saveData is true
- rel="external" links are treated like data-sveltekit-reload and ignored during prerendering

## examples

Preload on hover (default in app.html):

```html
<body data-sveltekit-preload-data="hover"></body>
```

Preload only on tap (for fast-changing data):

```html
<a data-sveltekit-preload-data="tap" href="/stonks">stonks</a>
```

Preload code eagerly:

```html
<a data-sveltekit-preload-code="eager" href="/about">About</a>
```

Full-page reload:

```html
<a data-sveltekit-reload href="/path">Path</a>
```

Replace history:

```html
<a data-sveltekit-replacestate href="/path">Path</a>
```

Keep focus (search input):

```html
<form data-sveltekit-keepfocus>
	<input type="text" name="query" />
</form>
```

No scroll:

```html
<a data-sveltekit-noscroll href="/path">Path</a>
```

Disable in child:

```html
<div data-sveltekit-preload-data>
	<a href="/a">preloaded</a>
	<div data-sveltekit-preload-data="false">
		<a href="/b">not preloaded</a>
	</div>
</div>
```

Conditional:

```svelte
<div data-sveltekit-preload-data={condition ? 'hover' : false}>
```

## pitfalls

- data-sveltekit-keepfocus on links is problematic for assistive technology — use only on persistent form elements
- viewport and eager preload-code only applies to links present in the DOM immediately after navigation

## related

- routing.md
- load.md
