import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function getCookie(name: string, request: NextRequest): string | null {
  const cookie = request.cookies.get(name);
  return cookie ? cookie.value : null;
}

export function middleware(request: NextRequest) {
  let token = getCookie("wagagaiToken", request);
  const { pathname } = request.nextUrl;

  if (token) {
    if (pathname == "/") {
      return NextResponse.redirect(
        new URL("/manage-certificates", request.url)
      );
    }
    return NextResponse.next();
  }

  if (pathname !== "/") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/dashboard",
    "/manage-certificates/:path*",
    "/add-certificate/:path*",
    "/settings/:path*",
  ],
};
