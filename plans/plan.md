# Home Page Execution Plan

## Objective

Create a modern, minimal home page for the SvelteKit documentation site following the project's architecture policy and design principles.

---

## Context

- **Framework**: SvelteKit + Svelte 5
- **Styling**: Tailwind CSS v4 + shadcn-svelte
- **Architecture**: Feature-sliced design (app → features → entities → shared)
- **Design**: Minimal, technical, professional (Vercel/Linear/Raycast style)

---

## Tasks

### 1. Research & Discovery

- [ ] Review existing components in `$lib/components/ui`
- [ ] Check available shadcn-svelte components
- [ ] Review docs content structure in `/docs`

### 2. Create Home Page Structure

**File**: `src/routes/+page.svelte`

**Sections**:

1. **Hero**
   - Title: Project name/tagline
   - Subtitle: Brief description
   - CTA buttons (Get Started, View Docs)

2. **Features Grid**
   - 3-4 key features with icons
   - Cards using shadcn Card component

3. **Documentation Preview**
   - Quick links to main doc sections
   - Search bar placeholder

4. **Footer**
   - Simple links (GitHub, etc.)

### 3. Create Required Components

Extract components following architecture rules:

#### 3.1. Feature Slice (if needed)

```
src/features/home/
├── ui/
│   ├── HeroSection.svelte
│   ├── FeaturesGrid.svelte
│   ├── DocsPreview.svelte
│   └── HomeFooter.svelte
└── index.ts
```

#### 3.2. Shared UI (reuse shadcn)

Use existing shadcn-svelte components from `$lib/components/ui`:

- Button
- Card
- Typography variants

### 4. Implementation Steps

1. **Install shadcn components** (if not present):

   ```bash
   bunx shadcn-svelte@latest add button card
   ```

2. **Create home feature slice**:
   - `src/features/home/ui/HeroSection.svelte`
   - `src/features/home/ui/FeaturesGrid.svelte`
   - `src/features/home/index.ts`

### 5. Design Guidelines

- **Color**: Use CSS variables from `layout.css`
- **Spacing**: Tailwind spacing scale
- **Typography**: Clean, technical
- **Icons**: Use `@lucide/svelte`
- **Dark mode**: Support via `mode-watcher`

---

---

## Commands Reference

```bash
# Development
bun run dev

# Type check
bun run check

# Lint
bun run lint

# Format
bun run format

# Install shadcn component
bunx shadcn-svelte@latest add <component>
```

---

## Success Criteria

1. ✅ Home page renders without errors
2. ✅ Follows feature-sliced architecture
3. ✅ Uses Svelte 5 runes correctly
4. ✅ Responsive design (mobile + desktop)
5. ✅ Dark mode support
6. ✅ Passes lint/type-check
7. ✅ Minimal, professional design
