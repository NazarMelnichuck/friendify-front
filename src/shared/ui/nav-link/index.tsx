import { FC, ReactNode } from "react"
import Link from "next/link"
import { clsx } from "clsx"

import styles from "./style.module.scss"

type Props = {
	href: string
	variant?: "default" | "primary"
	children: ReactNode
	className?: string
}

export const NavLink: FC<Props> = ({ href, children, variant = "default", className }) => {
	return (
		<Link
			href={href}
			className={clsx(
				styles.default,
				{
					[styles.link]: variant === "default",
					[styles.primary]: variant === "primary",
				},
				className,
			)}
		>
			{children}
		</Link>
	)
}
