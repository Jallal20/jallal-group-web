import { NextRequest, NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE } from "@/lib/session";

// `/api/admin/bootstrap` self-authenticates with the one-time bootstrap
// token and must stay reachable on a fresh deployment where no session
// exists yet. It is safe to expose: without the token it only returns 403.
const PUBLIC_ADMIN_PATHS = new Set([
  "/admin/login",
  "/api/admin/login",
  "/api/admin/bootstrap",
]);

/**
 * Fast first-line gate: unauthenticated requests never reach admin pages or
 * admin APIs. Real authorisation (role check against Appwrite) still happens
 * in every server route and page via getCurrentAdmin().
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Forward the request path to server components so the admin layout can
  // distinguish the public login page from guarded pages.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname);
  const pass = () => NextResponse.next({ request: { headers: requestHeaders } });

  if (PUBLIC_ADMIN_PATHS.has(pathname)) {
    return pass();
  }

  const hasSession = Boolean(request.cookies.get(ADMIN_SESSION_COOKIE));

  if (hasSession) {
    return pass();
  }

  if (pathname.startsWith("/api/")) {
    return NextResponse.json(
      { ok: false, code: "unauthorized", message: "Sign-in required." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const loginUrl = new URL("/admin/login", request.url);
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
