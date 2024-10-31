"use client"

import React, { FC } from "react"
import { Meta } from "../../../global"
import { Pagination } from "@/shared/ui/pagination"

type Props = {
	children: React.ReactNode
	paginationMeta: Meta | null | undefined
	getCurrentPage?: (page: number) => void
}

export const UsersBlock: FC<Props> = ({ children, paginationMeta, getCurrentPage }) => {

	return (
		<div className="flex flex-col gap-5 h-full overflow-hidden">
			<div className="flex flex-col gap-2 overflow-y-scroll">{children}</div>
			{paginationMeta &&
				<Pagination
					onChange={(value) => {
						if (getCurrentPage) getCurrentPage(value)
					}}
					meta={paginationMeta}
				/>
			}
		</div>
	)
}
