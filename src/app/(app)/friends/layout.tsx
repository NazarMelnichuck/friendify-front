"use client"

import React, { useEffect } from "react"
import { CustomTabs } from "@/shared/ui/tabs"
import { usePathname, useRouter } from "next/navigation"

type Props = {
	children: React.ReactNode
}

const tabs = [
	{
		value: "friends",
		label: "Friends",
		href: "/friends",
	},
	{
		value: "invites",
		label: "Invites",
		href: "/friends/invites",
	},
	{
		value: "requests",
		label: "Requests",
		href: "/friends/requests",
	},
]

export default function FriendsLayout({ children }: Props) {
	const pathname = usePathname()
	const { replace } = useRouter()

	// useEffect(() => {
	// 	const currentTab = tabs.find((tab) => tab.href.startsWith(pathname))
	//
	// 	if (currentTab) {
	// 		replace(currentTab.href)
	// 	}
	// }, [pathname])

	const clickTabHandler = (value: string | null) => {
		const currentTab = tabs.find((tab) => tab.value === value)

		if (currentTab?.href) {
			replace(currentTab.href)
		}
	}

	return (
		<CustomTabs
			tabs={tabs}
			classNames={{
				root: "flex flex-col h-full",
				panel: "flex flex-col h-full overflow-hidden",
			}}
			onChange={clickTabHandler}
			activeTab={tabs.find((tab) => tab.href.startsWith(pathname))?.value}
		>
			{children}
		</CustomTabs>
	)
}
