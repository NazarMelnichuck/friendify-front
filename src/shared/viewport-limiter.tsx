import { FC, ReactNode } from "react"

type Props = {
	children: ReactNode
};

export const ViewportLimiter: FC<Props> = ({ children }) => {
	return (
		<div className="h-[calc(100svh-184px)] md:h-[calc(100svh-124px)]">
			{ children }
		</div>
	)
}