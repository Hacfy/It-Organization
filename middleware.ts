import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname.startsWith("/dashboard") || pathname.startsWith("/super-admin")) {
    const authToken = request.cookies.get("authToken")?.value

    console.log("[v0] Middleware checking auth for:", pathname, "Token exists:", !!authToken)

    if (!authToken) {
      console.log("[v0] No auth token found, redirecting to login")
      const response = NextResponse.redirect(new URL("/auth/login", request.url))
      // Clear any stale cookies
      response.cookies.delete("authToken")
      return response
    }
  }

  if (
    pathname.startsWith("/auth/") &&
    !pathname.includes("/forgot-password") &&
    !pathname.includes("/reset-password")
  ) {
    const authToken = request.cookies.get("authToken")?.value
    if (authToken) {
      console.log("[v0] User already authenticated, redirecting to dashboard")
      return NextResponse.redirect(new URL("/dashboard", request.url))
    }
  }

  // Redirect root to login
  if (pathname === "/") {
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.gif$|.*\\.svg$).*)",
    "/",
  ],
}
