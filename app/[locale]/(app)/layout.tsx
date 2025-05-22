import React from "react"
import { Aside } from "@/widgets/aside"
import { Notifications } from "@/widgets/notifications"

import styles from "@/shared/styles/app-layout.module.scss"
import { Header } from "@/widgets/header"

export default async function AppLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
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
	)
}
