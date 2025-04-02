"use client"

import React, { Suspense } from "react"
import { CustomTabs, Tabs } from "@/shared/ui/tabs"
import { usePathname, useRouter } from "next/navigation"
import { ViewportLimiter } from "@/shared"
import { useNotificationsStore } from "@/shared/stores"

type Props = {
	children: React.ReactNode
}

const tabs = {
	friends: {
		value: "friends",
		label: "Friends",
		href: "/friends",
	},
	invites: {
		value: "invites",
		label: "Invites",
		href: "/friends/invites",
	},
	requests: {
		value: "requests",
		label: "Requests",
		href: "/friends/requests",
	},
}

export default function FriendsLayout({ children }: Props) {
	const pathname = usePathname()
	const { replace } = useRouter()

	const { friends } = useNotificationsStore()

	const clickTabHandler = (value: string | null) => {
		const currentTab = Object.values(tabs).find((tab) => tab.value === value)

		if (currentTab?.href) {
			replace(currentTab.href)
		}
	}

	const getIndicatorLabel = (href: string) => {
		switch (href) {
			case tabs.friends.href:
				return friends.count
			default:
				return
		}
	}

	return (
		<ViewportLimiter>
			<Tabs>

			</Tabs>
			{ /*<CustomTabs*/ }
			{ /*	tabs={ Object.values(tabs) }*/ }
			{ /*	classNames={{*/ }
			{ /*		root: "flex flex-col h-full gap-5",*/ }
			{ /*		list: "!mb-0",*/ }
			{ /*	}}*/ }
			{ /*	indicator={{*/ }
			{ /*		label: getIndicatorLabel(tabs.friends.href),*/ }
			{ /*		size: 20,*/ }
			{ /*		disabled: !replace,*/ }
			{ /*	}}*/ }
			{ /*	onChange={ clickTabHandler }*/ }
			{ /*	activeTab={ Object.values(tabs).find((tab) => tab.href.startsWith(pathname))?.value }*/ }
			{ /*>*/ }
			{ /*	<div className={ "flex flex-col h-[calc(100%-54px)]" }>*/ }
			{ /*		<Suspense>*/ }
			{ /*			{ children }*/ }
			{ /*		</Suspense>*/ }
			{ /*	</div>*/ }
			{ /*</CustomTabs>*/ }
			{ children }
		</ViewportLimiter>
	)
}
