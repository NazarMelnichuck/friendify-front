import { FC, ReactNode } from "react"
import Link from "next/link"
import { clsx } from "clsx"

import styles from "./style.module.scss"

type Props = {
	href: string
	variant?: "default" | "primary" | "light" | "filled"
	children: ReactNode
	isCurrentPage?: boolean
	className?: string
	onClick?: () => void
}

export const NavLink: FC<Props> = ({ href, children, variant = "default", isCurrentPage, onClick, className }) => {
	return (
		<Link
			href={ href }
			className={ clsx(
				styles.default,
				{
					[styles.link]: variant === "default",
					[styles.primary]: variant === "primary",
					[styles.light]: variant === "light",
					[styles.filled]: variant === "filled",
					[styles.active]: isCurrentPage,
				},
				className,
			) }
			onClick={ () => onClick }
		>
			{ children }
		</Link>
	)
}
