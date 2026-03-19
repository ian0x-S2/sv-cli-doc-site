# sv-doc site

This repository contains the presentation site for `sv-doc`.

`sv-doc` is a deterministic CLI for reading and searching Markdown documentation from the terminal. It is built for fast, scriptable access to a docs tree, especially for AI agents, automation workflows, and teams that want one documentation source for both rendered docs and raw Markdown access.

## Core model

- Documentation lives in `docs/` as Markdown.
- The site renders that content for human readers.
- The CLI reads the same content as raw Markdown for terminal workflows.
- Paths passed to `sv-doc` are always relative to the docs root.

Example:

```sh
sv-doc get svelte/runes/state/state.md
```

## Supported CLI usage modes

### Run from source

```sh
bun ./index.ts list
```

### Install as a linked CLI

```sh
bun install
bun link
sv-doc list
```

### Build a standalone executable

```sh
bun run build
bun run build:all
```

## Docs resolution order

`sv-doc` resolves documentation in this order:

1. `DOCS_ROOT`
2. `./docs`
3. Embedded docs in a standalone build

## Recommended workflow

```sh
sv-doc search "reactive state" --paths
sv-doc headings svelte/runes/state/state.md
sv-doc section svelte/runes/state/state.md "summary"
sv-doc get svelte/runes/state/state.md
```

## Site development

Install dependencies:

```sh
bun install
```

Start the development server:

```sh
bun run dev
```

Build the site:

```sh
bun run build
```

Preview the production build:

```sh
bun run preview
```
