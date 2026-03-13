# AGENTS.md

## Svelte Documentation

Project documentation is stored locally in `/docs`.

Docs are organized into small Markdown files by concept.

Example:

docs/
state/
state.md
state-raw.md
state-snapshot.md

Each file describes **one concept**.

---

## When to Consult Docs

Use the documentation if:

- framework behavior is uncertain
- Svelte/SvelteKit API usage must be verified
- implementation rules are unclear

---

## How to Search Docs

Use fast Unix search tools.

Find relevant files:

```
rg <keyword> docs/
```

Example:

```
rg "state snapshot" docs/
```

List topic folders:

```
ls docs/
```

Read a file:

```
cat docs/<path-to-file>.md
```

Load **only the relevant files**.

---

## Doc Structure

Files may include:

- summary
- rules
- examples
- pitfalls
- related

Prefer `summary` and `rules` for core behavior.
