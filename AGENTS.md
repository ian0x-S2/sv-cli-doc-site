# AGENTS.md

`sv-doc` is a high-performance CLI tool for navigating local markdown
documentation. Built with Bun for instant startup and minimal overhead.
Optimized for AI agents (LLMs) with deterministic, machine-readable output.

# Project context

- The Site documentation system follows a Unix-style philosophy: simple, composable, and readable by both humans and machines.

# Goal

Serve the same documentation in two formats:

Humans → rendered site using mdsvex

Agents → raw Markdown files

Both formats come from the same source files.

# Principles

Single source of truth: documentation lives in /docs as Markdown.

Human-friendly: rendered with mdsvex for the documentation website.

Agent-friendly: raw Markdown remains accessible for programmatic reading.

Small, modular files: each file represents a single concept.

Unix philosophy: simple files, predictable structure, easy to search.

# UI / UX Direction — Micro Design System

## Design Principles

### Content First

Documentation is the primary focus. The layout is skeletal, serving only to frame the content without visual noise.

### Micro-Scale Precision

- **Typography:** Smaller base scales (labels at 9px-11px).
- **Density:** High information density with minimal whitespace padding.
- **Monospace Priority:** Use `font-mono` for all functional elements, metadata, and navigation.

### Human + Agent Protocol

- Humans: Ultra-minimalist interface with clear hierarchy.
- Agents: Explicit "Protocol" labels and direct links to **Raw Markdown**.

### Unix Philosophy

- simple
- modular
- minimal visual noise
- functional beauty

---

## Visual Style

### Aesthetic

- **Technical Minimalism:** High-precision borders (0.5px - 1px) with low opacity (10-20%).
- **Micro-UI:** Compact buttons, small icons (size-3 to size-4), and tight grid layouts.
- **Data-Rich:** Metadata formatted as system strings (e.g., `Status: Production`, `Est_Read_5M`).
- **Subtle Glass:** Minimal use of `backdrop-blur` on headers and floating elements.
- **Theme:** High-contrast Dark/Light mode with a focus on neutral tones and a single primary accent.

### Base

- Precision-engineered
- Technical
- Anti-decorative

---

## Visual References

- Vercel (Technical parts)
- Linear (Compact mode)
- Raycast (Overlay/Search UI)
- shadcn/ui (Skeletal structure)
- Terminal/CLI interfaces

---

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

Use `sv-doc` for high-performance, deterministic search.

Find relevant files:

```bash
sv-doc search "keyword" --paths
```

Example:

```bash
sv-doc search "state snapshot" --paths
```

Map available topics:

```bash
sv-doc outline
```

Retrieve specific sections:

```bash
sv-doc section svelte/runes/state.md "summary"
```

Load **only the relevant sections**.

---

## Doc Structure

Files may include:

- summary
- rules
- examples
- pitfalls
- related

Prefer `summary` and `rules` for core behavior.

---

# Architecture Policy

Pattern: feature-sliced | Framework: Svelte 5 | Styling: utility-first

## Layers & Import Direction

app → features → entities → shared (unidirectional, strict)

| Layer    | May Import                 |
| -------- | -------------------------- |
| app      | features, entities, shared |
| features | entities, shared           |
| entities | shared                     |
| shared   | —                          |

- Cross-feature imports: FORBIDDEN
- Circular imports: FORBIDDEN
- Cross-slice imports must go through index.ts

## Directory Structure

src/
├── routes/ # load functions, actions — no domain logic
├── app/ # providers, router, global styles
├── features/<slice>/
│ ├── ui/ # components
│ ├── api/ # external I/O and API clients — called by load functions
│ └── index.ts # public API (required)
├── entities/<slice>/
│ ├── model/ # domain logic, validators, value objects (no reactive state)
│ ├── api/ # data access, response mapping
│ └── index.ts # public API (required)
└── shared/
├── ui-kit/ # primitives
├── api/ # base fetch only — no domain requests
├── lib/ # pure utils
└── types/ # global types

## File Conventions

| Type      | File            | Export          |
| --------- | --------------- | --------------- |
| component | \*.svelte       | PascalCase      |
| logic     | \*.svelte.ts    | camelCase       |
| service   | \*.service.ts   | camelCase       |
| types     | \*.types.ts     | PascalCase      |
| constants | \*.constants.ts | SCREAMING_SNAKE |

- Naming: kebab-case for files
- inline magic numbers — extract to named constants (\*.constants.ts)
- errors must be typed — no throwing raw strings
- boolean variables must use is/has/can prefix
- Barrel exports: required only at feature/entity roots (index.ts)
- No default exports on utilities

## Component Rules

- No data fetching in components — receive via props/load
- No business logic in components
- Extract to \*.svelte.ts when script > 25 lines or logic repeats across 2+ components
- Extract to new component when template has > 2 logical sections
- Max props: 10 | No prop drilling beyond depth 2
- Prefer composition over configuration (slots over boolean props)

## Svelte 5 Runes

- $state → local reactive state
- $derived → computed values (never $effect for derived state)
- $effect → side effects only (DOM, subscriptions)
- $props → component interface
- $bindable → explicit two-way binding (use sparingly)
- No legacy stores for local state

## State & Data Flow

route (load fn) → features/api (use case) → entities/api (data access) → entities/model (domain type)

- Side effects: allowed only in features/api and entities/api
- API errors must be mapped to domain types before reaching UI
- Every async operation requires loading + error state

## Forbidden

- Component fetching data directly
- Reactive state ($state) in entities
- Domain logic in features/api
- Raw API responses leaking to UI
- any type (use unknown + narrowing)
- Type assertions (as) except at data boundaries
