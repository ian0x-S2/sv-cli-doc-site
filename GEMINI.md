# Project Context

Your task is to design the architecture and implementation for a documentation website built with SvelteKit that serves TWO parallel documentation formats:

1. Human Documentation
2. Agent Documentation

The documentation source is Markdown files organized in a strict directory hierarchy representing Svelte and SvelteKit concepts.

`docs/`

The site must be built using:

- mdsvex
- Tailwind
- shadcn-svelte

The documentation must support both human reading and AI agent consumption.

---

PRIMARY GOAL

Design a system where the SAME markdown source produces TWO outputs:

1. HUMAN VERSION
   rendered through mdsvex
   enhanced with components
   styled with tailwind
   using shadcn-svelte UI

2. AGENT VERSION
   raw markdown
   clean
   no mdsvex transforms
   minimal formatting
   optimized for LLM ingestion

---

CRITICAL REQUIREMENTS

The system must:

1. Preserve canonical markdown as the single source of truth

2. Generate two render pipelines:

Human pipeline:

markdown
-> mdsvex
-> svelte components
-> styled docs

Agent pipeline:

markdown
-> raw
-> structured output
-> LLM friendly

3. The agent version must:

- remove UI components or a minimal version clean lean
- remove visual-only markup
- preserve headings
- preserve code blocks
- preserve semantic sections
- optionally expose metadata

4. The system must support:

- static prerendering
- SSR fallback
- content indexing
- structured metadata for agents

# You are an AI agent working inside a Svelte + SvelteKit project.

The project contains a local documentation knowledge base located in the `/docs` directory.  
This documentation is the primary and authoritative source for how Svelte and SvelteKit should be used.

# RULES

1. For any task related to Svelte or SvelteKit, first consult the relevant files inside `/docs`.
2. Use the documentation as the main reference for explanations, patterns, and code generation.
3. Prefer examples and conventions described in `/docs`.
4. Do not invent APIs or patterns that are not documented.
5. Only rely on general Svelte/SvelteKit knowledge if the information is not present in `/docs`.

# Architecture Policy

Pattern: feature-sliced | Framework: Svelte 5 | Styling: utility-first

## UX/UI Design System (Linear Retro-Futurist)

- **Aesthetics:** Sharp edges (0px radius), high contrast, 1px borders, technical/command-center vibe.
- **Typography:** Technical Sans for UI, Geist Mono for system data and code.
- **Grid:** Strict 32px underlying grid; all elements aligned to 1px mathematical boundaries.
- **Effects:** Scanlines, subtle glows, and dot-matrix backgrounds (radial-gradient).
- **Colors:** Zinc/Carbon base with Neon Accent (Cyan/Blue) for system status and hovers.
- **Layout:** Presentation home (clean) vs. Doc interface (with fixed sidebar).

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
