# Remote Functions

## summary
Type-safe server functions callable from anywhere in your app. Always run on the server. Available since SvelteKit 2.27. Currently experimental.

## rules
- export from .remote.js or .remote.ts files
- files can be placed anywhere in src except src/lib/server
- four types: query, form, command, prerender
- arguments should be validated with a Standard Schema library (Zod, Valibot)
- arguments and return values are serialized with devalue (supports Date, Map, Set, etc.)
- opt in via kit.experimental.remoteFunctions in svelte.config.js
- use compilerOptions.experimental.async to use await in components

## examples
Enable in config:
```js
// svelte.config.js
export default {
  kit: {
    experimental: { remoteFunctions: true }
  },
  compilerOptions: {
    experimental: { async: true }
  }
}
```

## related
- remote-query.md
- remote-form.md
- remote-command.md
- remote-prerender.md
- async.md
