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

/**
 * Native (WHATWG) fetch only accepts its own realm's FormData. node-appwrite
 * builds multipart bodies with the npm `undici` package's FormData — a
 * different class — and fetch then falls back to coercing the body to a
 * string, so the server receives no form fields at all (file uploads fail
 * with `Param "fileId" is not optional`). Rebuild the form natively.
 */
async function toNativeFormData(body: FormData): Promise<FormData> {
  const native = new FormData();
  for (const [key, value] of body.entries()) {
    if (typeof value === "string") {
      native.append(key, value);
    } else {
      const buffer = await value.arrayBuffer();
      native.append(
        key,
        new File([buffer], value.name || "blob", { type: value.type }),
      );
    }
  }
  return native;
}

const patchedFetch = async (
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<Response> => {
  if (init && typeof init === "object") {
    // ALPNProtocols/dispatcher are undici-only options that native fetch
    // rejects — strip them (the ALPN workaround is the point of this patch).
    const rest = { ...init } as Record<string, unknown>;
    delete rest.ALPNProtocols;
    delete rest.dispatcher;
    const body = rest.body;
    if (
      body !== null &&
      typeof body === "object" &&
      Object.prototype.toString.call(body) === "[object FormData]" &&
      !(body instanceof FormData)
    ) {
      rest.body = await toNativeFormData(body as FormData);
    }
    return nativeFetch(input as RequestInfo, rest as RequestInit);
  }
  return nativeFetch(input, init);
};

// node-appwrite uses CJS require('undici') and calls undici.fetch directly
// (see node_modules/node-appwrite/dist/client.js:3,689,707). Mutate the CJS
// module exports so node-appwrite picks up the native-fetch-backed version.
undiciExports.fetch = patchedFetch;

export { patchedFetch as fetch };
