"use client"

import React, { FC, ReactNode, useEffect, useRef } from "react"
import { Meta, User } from "../../../../global"
import { EmptyMessage } from "@/shared"
import { SearchInput } from "@/feature/search-input"
import { useUsersBlockContext } from "@/widgets/users-block"
import { IntersectionPagination } from "@/feature/intersection-pagination"

type Props = {
	usersApiData: User[] | null | undefined
	children?: (props: { user: User; index: number }) => ReactNode
	paginationMeta: Meta | null | undefined
	emptyMessage?: string
}

export const UsersBlock: FC<Props> = ({ children, usersApiData, paginationMeta, emptyMessage = "No data found" }) => {
	const { users, setUsers, page, setPage, setSearchValue } = useUsersBlockContext()

	const containerRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (usersApiData) {
			setUsers((prev) => {
				if (page === 1) {
					return usersApiData
				}

				const newUsers = usersApiData.filter(
					(newUser) => !prev.some((user) => user.id === newUser.id)
				);
				return [...prev, ...newUsers];
			})
		}
	}, [usersApiData])

	useEffect(() => {
		if (page) {
			setPage(Number(page))
		}
	}, [])

	console.log(users)

	return (
		<div className="flex flex-col gap-5 h-full">
			<SearchInput onEnter={(value) => setSearchValue(value)} />
			<div
				className="flex flex-col gap-2 h-full m-[-10px] p-[10px] pb-0 mb-0 overflow-y-scroll"
				ref={containerRef}
			>
				{children && !!users.length ? (
					users.map((user, index) => children({ user, index }))
				) : (
					<EmptyMessage className="flex justify-center items-center h-full">{emptyMessage}</EmptyMessage>
				)}
				<IntersectionPagination
					containerRef={containerRef}
					paginationMeta={paginationMeta}
					onLoadMore={(page) => setPage(page)}
				/>
			</div>
		</div>
	)
}
