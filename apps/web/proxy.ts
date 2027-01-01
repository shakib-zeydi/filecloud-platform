import { NextResponse, type NextRequest } from "next/server"

const guestPaths = [
  "/login",
  "/register",
  "/forgot-password",
  "/password-reset",
]
const protectedPaths = ["/dashboard"]

function matchesPath(pathname: string, paths: string[]) {
  return paths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  )
}

export async function proxy(request: NextRequest) {
  const isGuestPage = matchesPath(request.nextUrl.pathname, guestPaths)
  const isProtectedPage = matchesPath(request.nextUrl.pathname, protectedPaths)
  const isVerificationPage = matchesPath(request.nextUrl.pathname, [
    "/verify-email",
  ])

  if (!isGuestPage && !isProtectedPage && !isVerificationPage)
    return NextResponse.next()

  const sessionCookieName =
    process.env.LARAVEL_SESSION_COOKIE || "laravel-session"
  const sessionCookie = request.cookies.get(sessionCookieName)
  let isAuthenticated = false
  let isVerified = false

  if (sessionCookie) {
    const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL
    if (!serverUrl) {
      return new NextResponse("سرویس احراز هویت در دسترس نیست.", {
        status: 503,
      })
    }

    try {
      const response = await fetch(new URL("/api/v1/user", serverUrl), {
        headers: {
          Accept: "application/json",
          Cookie: `${sessionCookieName}=${sessionCookie.value}`,
          Origin: request.nextUrl.origin,
        },
        cache: "no-store",
        redirect: "manual",
        signal: AbortSignal.timeout(5000),
      })

      if (response.ok) {
        const body = await response.json()
        if (
          !body?.data ||
          !(
            body.data.email_verified_at === null ||
            typeof body.data.email_verified_at === "string"
          )
        ) {
          return new NextResponse("سرویس احراز هویت در دسترس نیست.", {
            status: 503,
          })
        }
        isAuthenticated = true
        isVerified = body.data.email_verified_at !== null
      } else if (response.status !== 401) {
        return new NextResponse("سرویس احراز هویت در دسترس نیست.", {
          status: 503,
        })
      }
    } catch {
      return new NextResponse("سرویس احراز هویت در دسترس نیست.", {
        status: 503,
      })
    }
  }

  if (isAuthenticated && isGuestPage) {
    return NextResponse.redirect(
      new URL(isVerified ? "/dashboard" : "/verify-email", request.url)
    )
  }

  if (!isAuthenticated && (isProtectedPage || isVerificationPage)) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  if (isAuthenticated && isProtectedPage && !isVerified) {
    return NextResponse.redirect(new URL("/verify-email", request.url))
  }

  if (isAuthenticated && isVerificationPage && isVerified) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/login/:path*",
    "/register/:path*",
    "/forgot-password/:path*",
    "/password-reset/:path*",
    "/dashboard/:path*",
    "/verify-email/:path*",
  ],
}
