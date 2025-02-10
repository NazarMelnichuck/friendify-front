import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
	if (request.nextUrl.pathname.startsWith("/messages")) {
		console.log("request.nextUrl.pathname", request.nextUrl.pathname)
		return NextResponse.redirect(new URL("/profile", request.url))
	}
}
