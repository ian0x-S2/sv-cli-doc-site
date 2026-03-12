# prerender (remote)

## summary
Like query but invoked at build time. Use for data that changes at most once per redeployment. Results are cached in the browser Cache API and cleared on new deployments.

## rules
- validate arguments with a Standard Schema
- SvelteKit automatically saves calls found during page prerendering
- specify additional inputs via the inputs option
- by default excluded from server bundle — set dynamic: true to allow runtime fallback
- cannot be used on pages with export const prerender = true (those pages are fully static)

## examples
Define:
```ts
import * as v from 'valibot'
import { prerender } from '$app/server'
import * as db from '$lib/server/database'

export const getPosts = prerender(async () => {
  return await db.sql`SELECT title, slug FROM post ORDER BY published_at DESC`
})

export const getPost = prerender(
  v.string(),
  async (slug) => {
    const [post] = await db.sql`SELECT * FROM post WHERE slug = ${slug}`
    if (!post) error(404, 'Not found')
    return post
  },
  {
    inputs: () => ['first-post', 'second-post'],
    dynamic: true
  }
)
```

## pitfalls
- calling a prerender function with an argument not in inputs (and dynamic: false) will fail at runtime

## related
- remote-functions.md
- remote-query.md
- page-options-prerender.md
