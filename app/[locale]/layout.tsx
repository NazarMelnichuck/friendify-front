import React from "react"
import "@/shared/styles/globals.scss"
import { Index } from "@/shared"
import { cookies } from "next/headers"
import { OgImage } from "@/shared/assets/images"
import { Metadata } from "next"
import { NextIntClientProvider } from "@/app/providers/next-int-client-provider"
import { hasLocale } from "next-intl"
import { getMessages, routing } from "@/shared/lib/i18n"
import { notFound } from "next/navigation"
import { ServiceWorker } from "@/feature/service-worker"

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

export default async function RootLayout({
	children,
	params
}: {
	children: React.ReactNode,
	params: Promise<{locale: string}>
}) {
	const cookie = await cookies()
	const themeCookie = cookie.get("theme")?.value

	const { locale } = await params;
	const messages = await getMessages(locale);
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	return (
		<html
			lang={ locale }
			data-mantine-color-scheme="light"
			className={ themeCookie === "dark" ? "dark" : "light" }
		>
			<body
				className="antialiased"
				cz-shortcut-listen="true"
			>
				<NextIntClientProvider
					locale={ locale }
					messages={ messages }
				>
					<Index>
						{ children }
					</Index>
				</NextIntClientProvider>
				<ServiceWorker />
			</body>
		</html>
	)
}
