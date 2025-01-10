import React, { FC, useEffect, useRef, useState } from "react"
import { FloatingIndicator, Tabs } from "@mantine/core"
import style from "./styles.module.scss"
import { clsx } from "clsx"

type Tab = {
	value: string
	label: string | React.ReactNode
}

type Props = {
	tabs: Tab[]
	classNames?: {
		root?: string
		tabSection?: string
		tab?: string
		list?: string
		tabLabel?: string
		panel?: string
	}
	onChange?: (value: string | null) => void
	activeTab?: string | null
	children: React.ReactNode
}

export const CustomTabs: FC<Props> = ({
	tabs,
	children,
	classNames,
	onChange,
	activeTab,
}) => {
	const [ value, setValue ] = useState<string | null>(
		activeTab ?? tabs[0].value,
	)
	const [ isRefsInitialized, setIsRefsInitialized ] = useState(false)
	const rootRef = useRef<HTMLDivElement | null>(null)
	const controlsRefs = useRef<Record<string, HTMLButtonElement | null>>({})

	const setControlRef = (val: string) => (node: HTMLButtonElement | null) => {
		controlsRefs.current[val] = node
		if (
			Object.keys(controlsRefs.current).length === tabs.length &&
			Object.values(controlsRefs.current).every(Boolean)
		) {
			setIsRefsInitialized(true)
		}
	}

	const onChangeHandler = (value: string | null) => {
		setValue(value)
		onChange?.(value)
	}

	useEffect(() => {
		if (activeTab) setValue(activeTab)
	}, [ activeTab ])

	return (
		<Tabs
			variant="none"
			value={ value }
			onChange={ onChangeHandler }
			classNames={{
				root: classNames?.root,
				tabSection: classNames?.tabSection,
				tab: classNames?.tab,
				list: classNames?.list,
				tabLabel: clsx([ classNames?.tabLabel ]),
				panel: classNames?.panel,
			}}
		>
			<Tabs.List
				ref={ rootRef }
				className={ style.list }
			>
				{ tabs.map((tab) => (
					<Tabs.Tab
						key={ tab.value }
						value={ tab.value }
						ref={ setControlRef(tab.value) }
						className={ style.tab }
					>
						{ tab.label }
					</Tabs.Tab>
				)) }
				{ isRefsInitialized && (
					<FloatingIndicator
						target={ value ? controlsRefs.current[value] : null }
						parent={ rootRef.current }
						className={ style.indicator }
					/>
				) }
			</Tabs.List>

			{ children }
		</Tabs>
	)
}
