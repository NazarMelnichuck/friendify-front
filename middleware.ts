import { NextRequest, NextResponse } from "next/server"
import { routing } from "@/shared/lib/i18n"
import createMiddleware from "next-intl/middleware"

const intlMiddleware = createMiddleware(routing);

export async function middleware(req: NextRequest) {
	const currentPath = req.nextUrl.pathname;

	if (
		currentPath.startsWith("/_next/") ||
		currentPath.startsWith("/api/") ||
		currentPath.startsWith("/favicon.ico")
	) {
		return NextResponse.next();
	}

	const token = req.cookies.get("token")?.value;

	if (!token && currentPath !== "/sign-in" && currentPath !== "/sign-up") {
		return NextResponse.redirect(new URL("/sign-in", req.nextUrl));
	} else if (token && currentPath === "/sign-in") {
		return NextResponse.redirect(new URL("/posts", req.nextUrl));
	}

	if (currentPath === "/") {
		return NextResponse.redirect(new URL("/posts", req.nextUrl));
	}

	return intlMiddleware(req);
}

export const config = {
	matcher: [ "/((?!_next|.*\\..*).*)" ]
};