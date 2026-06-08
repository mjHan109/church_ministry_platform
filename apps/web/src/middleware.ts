import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ROUTE_PERMISSIONS } from "@cmos/shared";

/**
 * Route protection scaffold.
 * Production: validate JWT and permissions server-side.
 * @see docs/architecture/auth.md
 * @see docs/06_PERMISSION_MATRIX.md section 4
 */
const PUBLIC_PATHS = ["/login", "/preview"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))
  ) {
    return NextResponse.next();
  }

  // Disabled until auth MVP — see docs/DEVELOPMENT.md
  if (process.env.NEXT_PUBLIC_AUTH_ENABLED !== "true") {
    return NextResponse.next();
  }

  // Permission map available for future server-side checks
  void ROUTE_PERMISSIONS;

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api).*)"],
};
