# GEMINI.md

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

## Svelte 5 Runes

- $state → local reactive state
- $derived → computed values
- $effect → side effects only
- $props → component interface
- $bindable → explicit two-way binding
- No legacy stores for local state
