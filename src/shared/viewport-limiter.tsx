import { FC, ReactNode } from "react"

type Props = {
	children: ReactNode
};

export const ViewportLimiter: FC<Props> = ({ children }) => {
	return (
		<div className="h-[calc(100svh-180px)] md:h-[calc(100svh-120px)]">
			{ children }
		</div>
	)
}