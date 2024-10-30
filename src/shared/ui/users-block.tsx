import React, { FC } from "react"

type Props = {
	children: React.ReactNode
}

export const UsersBlock: FC<Props> = ({ children }) => {
	return (
		<div className="flex flex-col gap-5 h-full">
			<div className="flex flex-col gap-2 overflow-y-scroll">{children}</div>
			<div>Pagination block</div>
		</div>
	)
}
