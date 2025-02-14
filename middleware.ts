import { NextRequest, NextResponse } from "next/server"

export async function middleware(req: NextRequest) {
	const currentPath = req.nextUrl.pathname;

	console.log(currentPath)

	if (currentPath === "/") {
		return NextResponse.redirect(new URL("/posts", req.nextUrl));
	}
}