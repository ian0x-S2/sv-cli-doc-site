# handleError

## summary
Called when an unexpected error occurs during loading, rendering, or from an endpoint. Use to log errors and return a sanitized error object safe for users. Defined in both hooks.server.js and hooks.client.js.

## rules
- only called for unexpected errors — not for error() from @sveltejs/kit
- return value becomes page.error
- return value must match App.Error shape (must include message: string)
- never throw inside handleError
- server: event is RequestEvent, type is HandleServerError
- client: event is NavigationEvent, type is HandleClientError
- customize App.Error in src/app.d.ts for type-safe additional properties

## examples
Declare custom error shape:
```ts
// src/app.d.ts
declare global {
  namespace App {
    interface Error {
      message: string
      errorId: string
    }
  }
}
export {}
```

Server:
```ts
// src/hooks.server.js
import type { HandleServerError } from '@sveltejs/kit'

export const handleError: HandleServerError = async ({ error, event, status, message }) => {
  const errorId = crypto.randomUUID()
  console.error(errorId, error)
  return {
    message: 'Whoops!',
    errorId
  }
}
```

Client:
```ts
// src/hooks.client.js
import type { HandleClientError } from '@sveltejs/kit'

export const handleError: HandleClientError = async ({ error, event }) => {
  const errorId = crypto.randomUUID()
  return {
    message: 'Whoops!',
    errorId
  }
}
```

## related
- hooks.md
- routing-error.md
