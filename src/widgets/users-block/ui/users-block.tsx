"use client"

import React, { FC, ReactNode, useEffect, useRef } from "react"
import { Meta, User } from "../../../../global"
import { EmptyMessage } from "@/shared"
import { useIntersection } from "@mantine/hooks"
import { SearchInput } from "@/feature/search-input"
import { useUsersBlockContext } from "@/widgets/users-block"

type Props = {
	usersApiData: User[] | null | undefined
	children?: (props: { user: User; index: number }) => ReactNode
	paginationMeta: Meta | null | undefined
	emptyMessage?: string
}

export const UsersBlock: FC<Props> = ({
	children,
	usersApiData,
	paginationMeta,
	emptyMessage = "No data found",
}) => {
	const {
		users,
		setUsers,
		page,
		setPage,
		setSearchValue,
	} = useUsersBlockContext()

	useEffect(() => {
		if (usersApiData) {
			setUsers((prev) => {
				if (page === 1) {
					return usersApiData
				}

				return [...prev, ...usersApiData]
			})
		}
	}, [usersApiData])

	const containerRef = useRef<HTMLDivElement>(null)

	const { ref, entry } = useIntersection({
		root: containerRef.current,
		threshold: 1
	})

	useEffect(() => {
		if (page) {
			setPage(Number(page))
		}
	}, [])

	useEffect(() => {
		if (entry?.isIntersecting && paginationMeta) {
			setPage(Number(paginationMeta?.current_page + 1))
		}
	}, [entry?.isIntersecting])

	return (
		<div className="flex flex-col gap-5 h-full">
			<SearchInput
				onEnter={(value) => setSearchValue(value)}
			/>
			<div className="flex flex-col gap-2 h-full overflow-y-scroll" ref={containerRef}>
				{children && users ? users.map(
					(user, index) => children({ user, index })
				) : (
					<EmptyMessage className="flex justify-center items-center h-full">
						{emptyMessage}
					</EmptyMessage>
				)}
				<div ref={ref}></div>
			</div>
		</div>
	)
}
