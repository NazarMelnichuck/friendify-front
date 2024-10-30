import { FC } from "react"
import { routes } from "@/shared/lib/routes"

import styles from "./style.module.scss"
import { Block, NavLink } from "@/shared"

export const Aside: FC = () => {
	return (
		<Block
			classNames={{
				root: styles.root,
				container: styles.container,
			}}
		>
			<ul className={styles.links}>
				{routes.map((route) => (
					<li key={route.href}>
						<NavLink
							href={route.href}
							className="w-full"
							variant="primary"
						>
							{route.label}
						</NavLink>
					</li>
				))}
			</ul>
		</Block>
	)
}
