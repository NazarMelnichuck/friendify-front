import React, { FC } from "react"
import { clsx } from "clsx"

type Props = {
	children: React.ReactNode
	classNames?: {
		root?: string
		container?: string
	}
}

export const Block: FC<Props> = ({ children, classNames }) => {
	return (
		<div
			className={ clsx(
				"bg-white h-full p-5 rounded-container shadow-shadow-block",
				classNames?.root,
			) }
		>
			<div className={ clsx("rounded-container", classNames?.container) }>
				{ children }
			</div>
		</div>
	)
}
