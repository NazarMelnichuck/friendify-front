"use client";

import React from "react"
import { CustomTabs } from "@/shared/ui/tabs"
import { useRouter } from "next/navigation"

type Props = {
	children: React.ReactNode
};

export default function FriendsLayout({ children }: Props) {
	const { replace } = useRouter()

	const tabs = [
		{
			value: "friends",
			label: "Friends",
			href: "/friends"
		},
		{
			value: "invites",
			label: "Invites",
			href: "/friends/invites"
		},
		{
			value: "requests",
			label: "Requests",
			href: "/friends/requests"
		},
	]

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
				panel: "flex flex-col h-full overflow-hidden"
			}}
			onChange={clickTabHandler}
		>
			{children}
		</CustomTabs>
	)
};