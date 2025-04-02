import React, { FC, useEffect, useRef, useState } from "react"
import { FloatingIndicator, Indicator, IndicatorProps, Tabs } from "@mantine/core"
import style from "./styles.module.scss"
import { clsx } from "clsx"

type Tab = {
	value: string
	label: string | React.ReactNode
}

type Props = {
	tabs: Tab[]
	indicator?: IndicatorProps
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

interface CustomTabsProps {
	value: string;
	onChange: (value: string) => void;
	children: React.ReactNode;
}

export const CustomTabs = ({ value, onChange, children }: CustomTabsProps) => (
	<Tabs
		value={ value }
		onChange={ onChange }
	>
		{ children }
	</Tabs>
);

interface TabProps {
	value: string;
	children: React.ReactNode;
}

const Tab = ({ value, children }: TabProps) => (
	<Tabs.Tab value={ value }>{ children }</Tabs.Tab>
);

const TabList = ({ children }: { children: React.ReactNode }) => (
	<Tabs.List>{ children }</Tabs.List>
);

const TabPanel = ({ value, children }: { value: string; children: React.ReactNode }) => (
	<Tabs.Panel value={ value }>{ children }</Tabs.Panel>
);

CustomTabs.List = TabList;
CustomTabs.Tab = Tab;
CustomTabs.Panel = TabPanel;

// export const CustomTabs: FC<Props> = ({
// 	tabs,
// 	children,
// 	indicator,
// 	classNames,
// 	onChange,
// 	activeTab,
// }) => {
// 	const [ value, setValue ] = useState<string | null>(
// 		activeTab ?? tabs[0].value,
// 	)
// 	const [ isRefsInitialized, setIsRefsInitialized ] = useState(false)
// 	const rootRef = useRef<HTMLDivElement | null>(null)
// 	const controlsRefs = useRef<Record<string, HTMLButtonElement | null>>({})
//
// 	const setControlRef = (val: string) => (node: HTMLButtonElement | null) => {
// 		controlsRefs.current[val] = node
// 		if (
// 			Object.keys(controlsRefs.current).length === tabs.length &&
// 			Object.values(controlsRefs.current).every(Boolean)
// 		) {
// 			setIsRefsInitialized(true)
// 		}
// 	}
//
// 	const onChangeHandler = (value: string | null) => {
// 		setValue(value)
// 		onChange?.(value)
// 	}
//
// 	useEffect(() => {
// 		if (activeTab) setValue(activeTab)
// 	}, [ activeTab ])
//
// 	return (
// 		<Tabs
// 			variant="none"
// 			value={ value }
// 			onChange={ onChangeHandler }
// 			classNames={{
// 				root: classNames?.root,
// 				tabSection: classNames?.tabSection,
// 				tab: classNames?.tab,
// 				list: classNames?.list,
// 				tabLabel: clsx([ classNames?.tabLabel ]),
// 				panel: classNames?.panel,
// 			}}
// 		>
// 			<Tabs.List ref={ rootRef }>
// 				{ tabs.map((tab) => (
// 					<Indicator
// 						{ ...indicator }
// 						key={ tab.value }
// 					>
// 						<Tabs.Tab
// 							value={ tab.value }
// 							ref={ setControlRef(tab.value) }
// 						>
// 							{ tab.label }
// 						</Tabs.Tab>
// 					</Indicator>
// 				)) }
// 				{ isRefsInitialized && (
// 					<FloatingIndicator
// 						target={ value ? controlsRefs.current[value] : null }
// 						parent={ rootRef.current }
// 						className={ style.indicator }
// 					/>
// 				) }
// 			</Tabs.List>
//
// 			{ children }
// 		</Tabs>
// 	)
// }
