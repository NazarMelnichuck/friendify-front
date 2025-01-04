import { FC } from "react"
import { clsx } from "clsx"

type Props = {
	children: string
	className?: string
};

export const EmptyMessage: FC<Props> = ({ children, className }) => {
	return (
		<div className={ clsx("text-gray-500 select-none", className) }>
			<span>{ children }</span>
		</div>
	)
}