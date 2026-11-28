/**
 * Patch undici's fetch to remove the ALPNProtocols option, which is not
 * supported by Cloudflare Workers' Node.js compatibility layer.
 *
 * Mutates undici's fetch export globally so node-appwrite (which imports
 * fetch from 'undici') uses the ALPNProtocols-safe version.
 */
import { fetch as undiciFetch } from "undici";

// Capture the original undici.fetch before any mutation, so patchedFetch
// can delegate to it without infinite recursion after undici.fetch is
// replaced below.
const originalUndiciFetch = undiciFetch;

const patchedFetch = async (
  input: unknown,
  init?: unknown,
): Promise<unknown> => {
  if (init && typeof init === "object" && "ALPNProtocols" in init) {
    const { ALPNProtocols, ...rest } = init as Record<string, unknown>;
    return originalUndiciFetch(input as URL, rest);
  }
  return originalUndiciFetch(input as URL);
};

// node-appwrite uses CJS require('undici') and calls undici.fetch directly
// (see node_modules/node-appwrite/dist/client.js:3,689,707). Mutate the CJS
// module exports so node-appwrite picks up the ALPNProtocols-safe version
// instead of the original that fails on Cloudflare Workers' Node.js
// compatibility layer.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const undiciExports = require("undici") as Record<string, unknown>;
undiciExports.fetch = patchedFetch;

export { patchedFetch as fetch };
