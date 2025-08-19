import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const authToken = request.cookies.get("auth-token")?.value
  const isAuthenticated = !!authToken
  const isLoginPage = request.nextUrl.pathname === "/login"
  const isRootPage = request.nextUrl.pathname === "/"
  const isApiRoute = request.nextUrl.pathname.startsWith("/api")

  // Allow API routes to handle their own authentication
  if (isApiRoute) {
    return NextResponse.next()
  }

  // Redirect to login if not authenticated and trying to access protected routes
  if (!isAuthenticated && !isLoginPage && !isRootPage) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  // Redirect to movies if authenticated and trying to access login
  if (isAuthenticated && isLoginPage) {
    return NextResponse.redirect(new URL("/movies", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.gif$|.*\\.svg$).*)"],
}
