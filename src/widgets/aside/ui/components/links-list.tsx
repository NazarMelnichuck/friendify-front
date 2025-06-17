"use client"

import styles from "@/widgets/aside/ui/style.module.scss"
import { NavLink, routes } from "@/shared"
import { usePathname } from "next/navigation"
import { UserMenu } from "@/feature/user-menu"
import { useNotificationsStore } from "@/shared/stores"
import { Indicator } from "@mantine/core"
import { useTranslations } from "next-intl"

export const LinksList = () => {
	const currentUrl = usePathname()

	const chatCount = useNotificationsStore(state => state.chat.unreadChats)
	const friendsCount = useNotificationsStore(state => state.friends.friend_requests_count)

	const t = useTranslations("Aside")

	const checkHasIndicator = (href: string) => {
		switch (href) {
			case routes.messages.href:
				return chatCount > 0;
			case routes.friends.href:
				return friendsCount > 0
			default:
				return false
		}
	}

	const getIndicatorLabel = (href: string) => {
		switch (href) {
			case routes.messages.href:
				return chatCount
			case routes.friends.href:
				return friendsCount
			default:
				return false
		}
	}

	return (
		<ul className={ styles.links }>
			<li>
				<UserMenu is_current_page={ currentUrl.includes("/profile") } />
			</li>
			{ Object.values(routes).map((route) => (
				<li key={ route.href }>
					<Indicator
						label={ getIndicatorLabel(route.href) }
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
								currentUrl === route.href || (route.href !== "/" && currentUrl.includes(route.href))
							}
						>
							{ route.icon }<span>{ t(route.label) }</span>
						</NavLink>
					</Indicator>
				</li>
			)) }
		</ul>
	)
}
