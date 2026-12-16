import { randomUUID } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";

const ADMIN_SESSION_COOKIE = "store_admin_session";

function applySecurityHeaders(response: NextResponse, contentSecurityPolicy: string): NextResponse {
  response.headers.set("Content-Security-Policy", contentSecurityPolicy);
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  if (process.env.NODE_ENV === "production") {
    response.headers.set("Strict-Transport-Security", "max-age=31536000");
  }
  return response;
}

export function proxy(request: NextRequest) {
  const nonce = Buffer.from(randomUUID()).toString("base64");
  const isDevelopment = process.env.NODE_ENV === "development";
  const contentSecurityPolicy = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDevelopment ? " 'unsafe-eval'" : ""}`,
    // Nonces don't cover inline `style` ATTRIBUTES (only <style> elements), so
    // next/image's built-in `style="color:transparent"` would be blocked and React
    // reports a hydration mismatch. Styles get 'unsafe-inline'; scripts stay locked.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    `connect-src 'self' https:${isDevelopment ? " ws: wss:" : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(process.env.NODE_ENV === "production" ? ["upgrade-insecure-requests"] : []),
  ].join("; ");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", contentSecurityPolicy);

  const pathname = request.nextUrl.pathname;
  // These admin routes must be reachable without a session: login (no credentials yet)
  // and the reset page (the whole point is the client has no password yet). The reset
  // page does nothing without a valid, unexpired, single-use token.
  const isPublicAdminRoute =
    pathname === "/admin/login" || pathname === "/admin/cambiar-contrasena";
  const isProtectedAdminRoute =
    pathname === "/admin" || (pathname.startsWith("/admin/") && !isPublicAdminRoute);
  // The cookie-presence check is only an early redirect; the layout and server actions verify its signature.
  if (isProtectedAdminRoute && !request.cookies.get(ADMIN_SESSION_COOKIE)?.value) {
    return applySecurityHeaders(
      NextResponse.redirect(new URL("/admin/login", request.url)),
      contentSecurityPolicy,
    );
  }

  return applySecurityHeaders(
    NextResponse.next({ request: { headers: requestHeaders } }),
    contentSecurityPolicy,
  );
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
