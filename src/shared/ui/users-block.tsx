"use client"

import React, { FC } from "react"
import { Meta } from "../../../global"
import { Pagination } from "@/shared/ui/pagination"
import { EmptyMessage } from "@/shared"
import { SearchUsers } from "../../feature/search-input"
import { SearchInputProps } from "@/feature/search-input/ui/search-input"

type Props = {
	children: React.ReactNode
	paginationMeta: Meta | null | undefined
	getCurrentPage?: (page: number) => void
	emptyMessage?: string
	search?: SearchInputProps
	isUrlSync?: boolean
}

export const UsersBlock: FC<Props> = ({
	children,
	paginationMeta,
	getCurrentPage,
	emptyMessage = "No data found",
	search,
	isUrlSync
}) => {
	const hasChildren = React.Children.count(children) > 0

	return (
		<div className="flex flex-col gap-5 h-full">
			{search && (
				<SearchUsers
					onChange={search.onChange}
					onEnter={search.onEnter}
					isUrlSync={isUrlSync}
				/>
			)}
			<div className="flex flex-col gap-2 h-full overflow-y-scroll">
				{hasChildren ? (
					children
				) : (
					<EmptyMessage className="flex justify-center items-center h-full">
						{emptyMessage}
					</EmptyMessage>
				)}
			</div>
			<Pagination
				onChange={(value: number) => {
					if (getCurrentPage) getCurrentPage(value)
				}}
				meta={paginationMeta}
			/>
		</div>
	)
}
