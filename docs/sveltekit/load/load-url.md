# URL data in load

## summary
load functions have access to url, route, and params to branch logic based on the current request.

## rules
- url is a URL instance with origin, hostname, pathname, searchParams
- url.hash is not available during load (unavailable on server)
- route.id is the route directory path relative to src/routes
- params is derived from url.pathname and route.id

## examples
```ts
import type { PageLoad } from './$types'

export const load: PageLoad = ({ url, route, params }) => {
  console.log(url.pathname)   // '/a/x/y/z'
  console.log(route.id)       // '/a/[b]/[...c]'
  console.log(params.b)       // 'x'
  console.log(params.c)       // 'y/z'
}
```

## related
- load.md
- load-rerun.md
