import { NextRequest, NextResponse } from "next/server"

export async function middleware(req: NextRequest) {
	const currentPath = req.nextUrl.pathname;

	if (currentPath === "/") {
		return NextResponse.redirect(new URL("/posts", req.nextUrl));
	}
}