import { FC } from "react"
import { routes } from "@/shared/lib/routes"

import styles from "./style.module.scss"
import { Block, NavLink } from "@/shared"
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
