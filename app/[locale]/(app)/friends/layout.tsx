"use client"

import React, { useRef, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { ViewportLimiter } from "@/shared"
import { useNotificationsStore } from "@/shared/stores"
import { FloatingIndicator, Indicator, Tabs } from "@mantine/core"
import style from "@/shared/ui/tabs/ui/styles.module.scss"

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

	const activeTab = Object.values(tabs).find((tab) => tab.href.startsWith(pathname))?.value

	const [ value, setValue ] = useState<string | null>(
		activeTab ?? Object.values(tabs)[0].value,
	)

	const [ isRefsInitialized, setIsRefsInitialized ] = useState(false)
	const rootRef = useRef<HTMLDivElement | null>(null)
	const controlsRefs = useRef<Record<string, HTMLButtonElement | null>>({})

	const setControlRef = (val: string) => (node: HTMLButtonElement | null) => {
		controlsRefs.current[val] = node
		if (
			Object.keys(controlsRefs.current).length === Object.values(tabs).length &&
			Object.values(controlsRefs.current).every(Boolean)
		) {
			setIsRefsInitialized(true)
		}
	}

	const onChangeHandler = (value: string | null) => {
		setValue(value)

		const currentTab = Object.values(tabs).find((tab) => tab.value === value)

		if (currentTab?.href) {
			replace(currentTab.href)
		}
	}

	const getIndicatorLabel = (href: string) => {
		switch (href) {
			case tabs.invites.href:
				return friends.friend_requests_count
			default:
				return
		}
	}

	return (
		<ViewportLimiter>
			<Tabs
				variant="none"
				value={ value }
				onChange={ onChangeHandler }
				classNames={{
					root: "h-full pt-3",
				}}
			>
				<Tabs.List ref={ rootRef }>
					{ Object.values(tabs).map((tab) => (
						<Indicator
							disabled={ !getIndicatorLabel(tab.href) }
							label={ getIndicatorLabel(tab.href) }
							size={ 20 }
							key={ tab.value }
						>
							<Tabs.Tab
								value={ tab.value }
								ref={ setControlRef(tab.value) }
							>
								{ tab.label }
							</Tabs.Tab>
						</Indicator>
					)) }
					{ isRefsInitialized && (
						<FloatingIndicator
							target={ value ? controlsRefs.current[value] : null }
							parent={ rootRef.current }
							className={ style.indicator }
						/>
					) }
				</Tabs.List>
				<div className="h-[calc(100%-50px)]">
					{ children }
				</div>
			</Tabs>
		</ViewportLimiter>
	)
}
