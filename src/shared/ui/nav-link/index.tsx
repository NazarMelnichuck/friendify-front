import { FC, ReactNode } from "react"
import Link from "next/link"
import { clsx } from "clsx"

import styles from "./style.module.scss"

type Props = {
	href: string
	variant?: "default" | "primary" | "light"
	children: ReactNode
	isCurrentPage?: boolean
	className?: string
}

export const NavLink: FC<Props> = ({ href, children, variant = "default", isCurrentPage, className }) => {
	return (
		<Link
			href={ href }
			className={ clsx(
				styles.default,
				{
					[styles.link]: variant === "default",
					[styles.primary]: variant === "primary",
					[styles.light]: variant === "light",
					[styles.active]: isCurrentPage,
				},
				className,
			) }
		>
			{ children }
		</Link>
	)
}
