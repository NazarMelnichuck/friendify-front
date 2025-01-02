"use client"

import { FC } from "react"
import styles from "@/widgets/aside/ui/style.module.scss"
import { NavLink, routes } from "@/shared"
import { usePathname } from "next/navigation"

type Props = {}

export const LinksList: FC<Props> = () => {
	const currentUrl = usePathname()

	return (
		<ul className={ styles.links }>
			{ routes.map((route) => (
				<li key={ route.href }>
					<NavLink
						href={ route.href }
						className="w-full !flex items-center gap-2"
						variant="primary"
						isCurrentPage={
							currentUrl === route.href || (route.href !== "/" && currentUrl.startsWith(route.href))
						}
					>
						{ route.icon }<span>{ route.label }</span>
					</NavLink>
				</li>
			)) }
		</ul>
	)
}
