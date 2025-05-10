import React from "react"
import "@/shared/styles/globals.scss"
import { Index } from "@/shared"
import { cookies } from "next/headers"
import { OgImage } from "@/shared/assets/images"
import { Metadata } from "next"

export const metadata: Metadata = {
	title: "Friendify — Social Media",
	description: "Social media app for diploma project developed by Nazar Melnychuk",
	icons: [
		{ rel: "icon", type: "image/png", sizes: "96x96", url: "/favicon/favicon-96x96.png" },
		{ rel: "icon", type: "image/svg+xml", url: "/favicon/favicon.svg" },
		{ rel: "shortcut icon", url: "/favicon/favicon.ico" },
		{ rel: "apple-touch-icon", sizes: "180x180", url: "/favicon/apple-touch-icon.png" },
	],
	manifest: "/favicon/site.webmanifest",
	openGraph: {
		title: "Friendify — Social Media",
		description: "Social media app for diploma project developed by Nazar Melnychuk",
		images: [ OgImage.src ],
	},
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
	const cookie = await cookies()
	const themeCookie = cookie.get("theme")?.value

	return (
		<html
			lang="en"
			data-mantine-color-scheme="light"
			className={ themeCookie === "dark" ? "dark" : "light" }
		>
			<body
				className="antialiased"
				cz-shortcut-listen="true"
			>
				<Index>{ children }</Index>
			</body>
		</html>
	)
}
