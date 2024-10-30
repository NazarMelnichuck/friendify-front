"use client"

import { FC } from "react"
import styles from "@/widgets/aside/ui/style.module.scss"
import { routes } from "@/shared/lib/routes"
import { NavLink } from "@/shared"
import { usePathname } from "next/navigation"

type Props = {}

export const LinksList: FC<Props> = ({}) => {
	const currentUrl = usePathname()

	return (
		<ul className={styles.links}>
			{routes.map((route) => (
				<li key={route.href}>
					<NavLink
						href={route.href}
						className="w-full"
						variant="primary"
						isCurrentPage={route.href === currentUrl}
					>
						{route.label}
					</NavLink>
				</li>
			))}
		</ul>
	)
}
