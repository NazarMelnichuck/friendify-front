import React, { FC } from "react"
import { Pagination } from "@mantine/core"

type Props = {
	children: React.ReactNode
}

export const UsersBlock: FC<Props> = ({ children }) => {
	return (
		<div className="flex flex-col gap-5 h-full overflow-hidden">
			<div className="flex flex-col gap-2 overflow-y-scroll">{children}</div>
			<Pagination total={10} />
		</div>
	)
}
