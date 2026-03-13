# Routing

## summary

SvelteKit uses filesystem-based routing. Directories inside src/routes map to URL paths. Route files are identified by a + prefix.

## rules

- src/routes is the root route
- subdirectories create new routes
- [param] directories create dynamic route parameters
- all route files can run on the server
- all route files run on the client except +server files
- +layout and +error files apply to subdirectories as well as their own directory

## examples

```
src/routes/             → /
src/routes/about        → /about
src/routes/blog/[slug]  → /blog/:slug
```

## related

- routing-page.md
- routing-layout.md
- routing-server.md
- routing-error.md
