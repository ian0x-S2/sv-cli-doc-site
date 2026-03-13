# transport

## summary

Defines custom type serializers (transporters) for passing non-JSON-serializable values across the server/client boundary from load functions and form actions. Defined in src/hooks.js.

## rules

- each transporter has encode (server) and decode (client) functions
- encode returns a serializable representation or falsy if the value is not this type
- decode reconstructs the original type from the encoded value

## examples

```ts
// src/hooks.js
import { Vector } from '$lib/math';
import type { Transport } from '@sveltejs/kit';

export const transport: Transport = {
	Vector: {
		encode: (value) => value instanceof Vector && [value.x, value.y],
		decode: ([x, y]) => new Vector(x, y)
	}
};
```

## related

- hooks.md
- load.md
