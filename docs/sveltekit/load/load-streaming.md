# Streaming with promises

## summary
Server load functions can return unresolved promises. SvelteKit streams them to the browser as they resolve, allowing the page to render before all data is ready.

## rules
- return a promise without awaiting it to stream
- await critical data, leave non-critical data as unresolved promises
- handle promise rejections — unhandled rejections can crash the server
- streaming only works when JavaScript is enabled
- cannot call setHeaders or throw redirects inside a streamed promise
- universal load promises are NOT streamed — avoid returning promises from universal load on SSR pages
- platforms that buffer responses (AWS Lambda, Firebase) will not stream

## examples
```ts
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ params }) => {
  return {
    post: await loadPost(params.slug),  // awaited — required for render
    comments: loadComments(params.slug) // not awaited — streamed
  }
}
```
```svelte
<script lang="ts">
  import type { PageProps } from './$types'
  let { data }: PageProps = $props()
</script>

<h1>{data.post.title}</h1>

{#await data.comments}
  <p>Loading comments...</p>
{:then comments}
  {#each comments as comment}
    <p>{comment.content}</p>
  {/each}
{:catch error}
  <p>Error: {error.message}</p>
{/await}
```

Handling rejections manually:
```ts
const safe = Promise.reject()
safe.catch(() => {})
return { safe }
```

## related
- load.md
- await.md
