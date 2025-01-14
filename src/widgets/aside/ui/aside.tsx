"use client"

import { FC } from "react"

import { Block } from "@/shared"
import { LinksList } from "@/widgets/aside/ui/components/links-list"

import styles from "./style.module.scss"
import { ThemeSwitch } from "@/feature/theme-switch"

export const Aside: FC = () => {
	return (
		<div className={ styles.wrapper }>
			<Block
				classNames={{
					root: styles.root,
					container: styles.container,
				}}
			>
				<LinksList />
				<ThemeSwitch />
			</Block>
		</div>
	)
}
