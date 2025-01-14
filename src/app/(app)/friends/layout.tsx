"use client"

import React, { Suspense } from "react"
import { CustomTabs } from "@/shared/ui/tabs"
import { usePathname, useRouter } from "next/navigation"
import { Tabs } from "@mantine/core"
import { ViewportLimiter } from "@/shared"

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

	const clickTabHandler = (value: string | null) => {
		const currentTab = tabs.find((tab) => tab.value === value)

		if (currentTab?.href) {
			replace(currentTab.href)
		}
	}

	return (
		<ViewportLimiter>
			<CustomTabs
				tabs={ tabs }
				classNames={{
					root: "flex flex-col h-full gap-5",
					list: "!mb-0",
				}}
				onChange={ clickTabHandler }
				activeTab={ tabs.find((tab) => tab.href.startsWith(pathname))?.value }
			>
				<div className={ "flex flex-col h-[calc(100%-54px)]" }>
					<Suspense>
						{ children }
					</Suspense>
				</div>
			</CustomTabs>
		</ViewportLimiter>
	)
}
