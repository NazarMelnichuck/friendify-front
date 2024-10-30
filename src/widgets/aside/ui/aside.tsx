import { FC } from "react"

import styles from "./style.module.scss"
import { Block } from "@/shared"
import { UserMenu } from "@/feature/user-menu"
import { LinksList } from "@/widgets/aside/ui/components/links-list"

export const Aside: FC = () => {
	return (
		<Block
			classNames={{
				root: styles.root,
				container: styles.container,
			}}
		>
			<LinksList />
			<UserMenu />
		</Block>
	)
}
