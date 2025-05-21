import React from "react"
import { Aside } from "@/widgets/aside"
import { Notifications } from "@/widgets/notifications"

import styles from "@/shared/styles/app-layout.module.scss"
import { Header } from "@/widgets/header"
import { getTranslations } from "next-intl/server"
import { getMessages, routing } from "@/shared/lib/i18n"
import { hasLocale } from "next-intl"
import { notFound } from "next/navigation"
import { NextIntClientProvider } from "@/app/providers/next-int-client-provider"

export default async function AppLayout({
	children,
	params
}: Readonly<{
	children: React.ReactNode
	params: Promise<{ locale: string }>
}>) {

	const { locale } = await params;
	const messages = await getMessages(locale);
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	const t = await getTranslations("Test");

	console.log("from (app) layout", t("test"));

	return (
		<NextIntClientProvider
			locale={ locale }
			messages={ messages }
		>
			<div className={ styles.appLayout }>
				<Aside />
				<div className={ styles.right }>
					<Header />
					<main className={ styles.main }>
						<div className={ styles.mainContainer }>

							{ children }
						</div>
					</main>
				</div>
				<Notifications />
			</div>
		</NextIntClientProvider>
	)
}
