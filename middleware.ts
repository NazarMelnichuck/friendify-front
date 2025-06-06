import { NextRequest, NextResponse } from "next/server"
import { routing } from "@/shared/lib/i18n"
import createMiddleware from "next-intl/middleware"

const intlMiddleware = createMiddleware(routing);


export async function middleware(req: NextRequest) {
	const { pathname, locale } = req.nextUrl;

	const intlResponse = intlMiddleware(req);
	if (intlResponse && intlResponse.status === 307) {
		return intlResponse;
	}

	const token = req.cookies.get("token")?.value || null;
	const isAuthPage = pathname.includes("/sign-in") ||
		pathname.includes("/sign-up") ||
		pathname.includes("/reset") ||
		pathname.includes("/recover");
	const currentLocale = locale || routing.defaultLocale;

	if (!token && !isAuthPage) {
		return NextResponse.redirect(new URL(`/${currentLocale}/sign-in`, req.url));
	}

	if (token && pathname.includes("/sign-in")) {
		return NextResponse.redirect(new URL(`/${currentLocale}/posts`, req.url));
	}

	if (pathname === `/${currentLocale}` || pathname === "/") {
		return NextResponse.redirect(new URL(`/${currentLocale}/posts`, req.url));
	}

	return intlResponse;
}

export const config = {
	matcher: [ "/((?!_next|.*\\..*).*)" ]
};