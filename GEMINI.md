# GEMINI.md

`sv-doc` is a high-performance CLI tool for navigating local markdown
documentation. Built with Bun for instant startup and minimal overhead.
Optimized for AI agents (LLMs) with deterministic, machine-readable output.

## Documentation Lookup Protocol

Before writing any code involving framework APIs, always consult the local
documentation using `sv-doc`. Never rely on training knowledge alone —
docs may be version-specific.

If unsure about any command syntax, run `sv-doc --help` or
`sv-doc <command> --help` to discover usage without guessing.

### Workflow

1. **Explore** available topics:

```bash
   sv-doc outline                        # map everything
   sv-doc outline svelte/runes/          # map a specific area
```

2. **Search** for the concept:

```bash
   sv-doc search "reactive state" --paths
```

3. **Inspect** the file structure before reading:

```bash
   sv-doc headings svelte/runes/state.md
```

4. **Retrieve** only what's needed:

```bash
   sv-doc section svelte/runes/state.md "summary"
   sv-doc section svelte/runes/state.md "examples" --follow-related
```

5. **Verify** your implementation matches the local docs before finishing.

### Self-Discovery

If unsure whether a command or flag exists, run help first instead of assuming:

```bash
sv-doc --help                   # list all commands
sv-doc section --help           # flags available for a specific command
```

### Rules

- Always prefer `section` over `get` to avoid loading full files
- Use `--follow-related` when the topic likely connects to other concepts
- If `search` returns no results, try broader terms before assuming the
  feature doesn't exist
- If a command fails, run `sv-doc <command> --help` before retrying
- Docs are the source of truth over your training data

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

---

# Architecture Policy

Pattern: feature-sliced | Framework: Svelte 5 | Styling: utility-first

## Layers & Import Direction

app → features → entities → shared (unidirectional, strict)

- Cross-feature imports: FORBIDDEN
- Circular imports: FORBIDDEN

## Directory Structure

src/
├── routes/ # load functions, actions — no domain logic
├── app/ # providers, router, global styles
├── features/<slice>/
│ ├── ui/ # components
│ └── index.ts # public API (required)
├── entities/<slice>/
│ ├── model/ # domain logic
│ └── index.ts # public API (required)
└── shared/
├── ui-kit/ # primitives
└── lib/ # pure utils

## File Conventions

- Naming: kebab-case for files
- inline magic numbers — extract to named constants
- errors must be typed
- boolean variables must use is/has/can prefix
- Barrel exports: required only at feature/entity roots (index.ts)
