"use client"

import styles from "@/widgets/aside/ui/style.module.scss"
import { NavLink, routes } from "@/shared"
import { usePathname } from "next/navigation"
import { UserMenu } from "@/feature/user-menu"
import { useNotificationsStore } from "@/shared/stores"
import { Indicator } from "@mantine/core"

export const LinksList = () => {
	const currentUrl = usePathname()

	const { chat } = useNotificationsStore()

	const checkHasIndicator = (href: string) => {
		if (href === "/messages") {
			if (chat.unreadChats > 0) {
				return true
			}
		}

		return false
	}

	return (
		<ul className={ styles.links }>
			<li>
				<UserMenu />
			</li>
			{ routes.map((route) => (
				<li key={ route.href }>
					<Indicator
						label={ chat.unreadChats }
						size={ 25 }
						withBorder
						offset={ 5 }
						disabled={ !checkHasIndicator(route.href) }
					>
						<NavLink
							href={ route.href }
							className="w-full !flex items-center gap-2"
							variant="primary"
							isCurrentPage={
								currentUrl === route.href || (route.href !== "/" && currentUrl.startsWith(route.href))
							}
						>
							{ route.icon }<span>{ route.label }</span>
						</NavLink>
					</Indicator>
				</li>
			)) }
		</ul>
	)
}
