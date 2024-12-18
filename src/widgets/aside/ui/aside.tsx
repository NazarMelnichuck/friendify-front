"use client"

import { FC } from "react"

import { Block } from "@/shared"
import { UserMenu } from "@/feature/user-menu"
import { LinksList } from "@/widgets/aside/ui/components/links-list"

import styles from "./style.module.scss"

import { useMediaQuery } from "@mantine/hooks"

export const Aside: FC = () => {
	const matches = useMediaQuery("(min-width: 768px)")

	return (
		<Block
			 classNames={{
				root: styles.root,
				container: styles.container,
			}}
		>
			<LinksList />
			{/*{matches && <UserMenu />}*/}
			<UserMenu />
		</Block>
	)
}
