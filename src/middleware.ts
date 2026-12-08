import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

async function readAdminToken(request: NextRequest) {
  const secret = process.env.AUTH_SECRET;
  const secure =
    request.nextUrl.protocol === "https:" ||
    request.headers.get("x-forwarded-proto") === "https";

  // Auth.js v5 cookie names differ from classic next-auth.
  const cookieNames = secure
    ? ["__Secure-authjs.session-token", "__Secure-next-auth.session-token"]
    : ["authjs.session-token", "next-auth.session-token"];

  for (const cookieName of cookieNames) {
    const token = await getToken({
      req: request,
      secret,
      secureCookie: secure,
      cookieName,
    });
    if (token) {
      return token;
    }
  }

  return getToken({
    req: request,
    secret,
    secureCookie: secure,
  });
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  const token = await readAdminToken(request);

  if (pathname === "/admin/login") {
    if (token) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  if (!token) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
