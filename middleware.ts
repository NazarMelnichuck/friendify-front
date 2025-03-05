import { NextRequest, NextResponse } from "next/server"

export async function middleware(req: NextRequest) {
	const currentPath = req.nextUrl.pathname;

	if (
		currentPath.startsWith("/_next/") ||
		currentPath.startsWith("/api/") ||
		currentPath.startsWith("/favicon.ico")
	) {
		console.log("middleware: skip", currentPath);
		return NextResponse.next();
	}

	const token = req.cookies.get("token")?.value;

	if (!token && currentPath !== "/sign-in") {
		return NextResponse.redirect(new URL("/sign-in", req.nextUrl));
	} else if (token && currentPath === "/sign-in") {
		return NextResponse.redirect(new URL("/posts", req.nextUrl));
	}

	if (currentPath === "/") {
		return NextResponse.redirect(new URL("/posts", req.nextUrl));
	}
}