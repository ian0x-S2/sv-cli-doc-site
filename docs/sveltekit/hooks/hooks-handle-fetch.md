# handleFetch

## summary
Intercepts and modifies fetch calls made inside load, actions, handle, and other server contexts. Useful for redirecting SSR requests to internal services.

## rules
- only runs on the server and during prerendering
- can modify or replace the request before it is sent
- follows browser credentials model for cookies — same-origin forwards cookie/authorization
- cross-origin cookies forwarded only if request URL is subdomain of the app
- sibling subdomains (www.example.com / api.example.com) do not share cookies automatically — forward manually

## examples
Redirect SSR requests to internal service:
```ts
import type { HandleFetch } from '@sveltejs/kit'

export const handleFetch: HandleFetch = async ({ request, fetch }) => {
  if (request.url.startsWith('https://api.yourapp.com/')) {
    request = new Request(
      request.url.replace('https://api.yourapp.com/', 'http://localhost:9999/'),
      request
    )
  }
  return fetch(request)
}
```

Manually forward cookies for sibling subdomains:
```ts
export const handleFetch: HandleFetch = async ({ event, request, fetch }) => {
  if (request.url.startsWith('https://api.my-domain.com/')) {
    request.headers.set('cookie', event.request.headers.get('cookie') ?? '')
  }
  return fetch(request)
}
```

## related
- hooks.md
- hooks-handle.md
- load-fetch.md
