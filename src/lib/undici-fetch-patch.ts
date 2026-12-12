/**
 * Route node-appwrite's undici fetch through the runtime's native fetch.
 *
 * Cloudflare Workers' Node.js compatibility layer does not implement the
 * `options.ALPNProtocols` option that undici's TLS connector passes by
 * default, so every undici fetch fails with "The options.ALPNProtocols
 * option is not implemented". The native fetch accepts the same
 * (input, init) signature node-appwrite uses and has no such limitation.
 */
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const undiciExports = require("undici") as Record<string, unknown>;

const nativeFetch = globalThis.fetch.bind(globalThis);

const patchedFetch = (
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<Response> => {
  if (init && typeof init === "object") {
    const { ALPNProtocols, dispatcher, ...rest } = init as Record<
      string,
      unknown
    >;
    if (ALPNProtocols !== undefined || dispatcher !== undefined) {
      return nativeFetch(input as RequestInfo, rest as RequestInit);
    }
  }
  return nativeFetch(input, init);
};

// node-appwrite uses CJS require('undici') and calls undici.fetch directly
// (see node_modules/node-appwrite/dist/client.js:3,689,707). Mutate the CJS
// module exports so node-appwrite picks up the native-fetch-backed version.
undiciExports.fetch = patchedFetch;

export { patchedFetch as fetch };
