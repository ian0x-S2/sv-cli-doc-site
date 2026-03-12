# +layout files

## summary
+layout.svelte wraps all pages in the same directory and subdirectories. Layouts can be nested. Data is available to all child pages.

## rules
- must render children via {@render children()}
- +layout.js runs load on server and client
- +layout.server.js runs load only on server
- layout data is available to all child pages via the data prop
- page options exported from layout apply as defaults to child pages
- layouts are nested by default — each inherits the layout above it

## examples
Root layout:
```svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
  import type { LayoutProps } from './$types'

  let { children }: LayoutProps = $props()
</script>

<nav>
  <a href="/">Home</a>
  <a href="/about">About</a>
</nav>

{@render children()}
```

Nested layout with data:
```svelte
<!-- src/routes/settings/+layout.svelte -->
<script lang="ts">
  import type { LayoutProps } from './$types'

  let { data, children }: LayoutProps = $props()
</script>

{#each data.sections as section}
  <a href="/settings/{section.slug}">{section.title}</a>
{/each}

{@render children()}
```

+layout.js load:
```ts
import type { LayoutLoad } from './$types'

export const load: LayoutLoad = () => {
  return {
    sections: [
      { slug: 'profile', title: 'Profile' },
      { slug: 'notifications', title: 'Notifications' }
    ]
  }
}
```

+layout.server.js load:
```ts
import type { LayoutServerLoad } from './$types'

export const load: LayoutServerLoad = async () => {
  return {
    sections: await getSections()
  }
}
```

## related
- routing.md
- routing-page.md
- load.md
