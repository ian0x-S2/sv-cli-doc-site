# Universal vs Server load

## summary

Universal load (+page.js) runs on server and client. Server load (+page.server.js) runs only on the server. Use server load for database access, private env vars, and cookies.

## rules

- server load always runs on the server
- universal load runs on server during SSR, then in browser during hydration and navigation
- server load runs first when both exist in the same route
- server load return value is passed as data property to universal load when both exist
- universal load can return non-serializable values (class instances, component constructors)
- server load return values must be serializable via devalue
- use server load for: databases, private env vars, cookies
- use universal load for: external APIs without private credentials, non-serializable return values

## examples

Using both together:

```ts
// +page.server.js
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return { serverMessage: 'hello from server' };
};
```

```ts
// +page.js
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ data }) => {
	return {
		serverMessage: data.serverMessage,
		universalMessage: 'hello from universal'
	};
};
```

## related

- load.md
- load-fetch.md
