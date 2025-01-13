"use client"

import React, { FC, useEffect, useRef } from "react"
import { EmptyMessage } from "@/shared"
import { SearchInput } from "@/feature/search-input"
import { useUsersBlockContext } from "@/widgets/users-block"
import { UserItem, UserItemSkeleton } from "@/entities/user-item"
import { FriendStatus, Meta, User } from "../../../../global"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"
import { useSkeleton } from "@/shared/ui/skeleton"
import { Pagination } from "@/shared/ui/pagination"
import { clsx } from "clsx"

type Props = {
	usersApiData: User[] | null | undefined
	paginationMeta: Meta | null | undefined
	isLoading: boolean
	isFetching: boolean
	skeletonsCount?: number
	emptyMessage?: string
	removeOnFriendStatusChange?: boolean
}

export const UsersBlock: FC<Props> = ({
	usersApiData,
	paginationMeta,
	isLoading,
	isFetching,
	skeletonsCount = 15,
	emptyMessage = "No data found",
	removeOnFriendStatusChange = false
}) => {
	const {
		users,
		setPage,
		setSearchValue,
		onlineUsers,
		updateUserStatus,
		removeUserFromList
	} = useUsersBlockContext(usersApiData)

	const skeletons = useSkeleton({
		component: <UserItemSkeleton />,
		isLoading: isLoading || isFetching,
		quantity: skeletonsCount
	})

	const containerRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (isFetching && containerRef.current) containerRef.current.scrollTo(0, 0)
	}, [ isFetching ])

	const onFriendStatusChange = (userId: number, newStatus: FriendStatus) => {
		updateUserStatus(userId, newStatus)

		if (removeOnFriendStatusChange) removeUserFromList(userId)
	}

	return (
		<div className="flex flex-col gap-5 h-full">
			<SearchInput onEnter={ (value) => setSearchValue(value) } />
			<div
				className={ clsx("overflow-y-scroll m-[-10px] p-[10px]", {
					"hidden": !users?.length && !isLoading
				}) }
				ref={ containerRef }
			>
				<div className="flex flex-col gap-2">
					{ skeletons }
					{ !!users.length && !isLoading && !isFetching && (
						users.map((user) => (
							<UserItem
								data={ user }
								onlineIndicator={{
									isActive: user.friend_status?.status === FriendStatusValue.FRIEND,
									isOnline: onlineUsers.includes(user.id)
								}}
								onFriendStatusChange={ onFriendStatusChange }
								key={ user.id }
							/>
						) )
					) }
					{ paginationMeta && !!users.length && (
						<Pagination
							meta={ paginationMeta }
							onChange={ setPage }
						/>
					) }
				</div>
			</div>
			{ !usersApiData?.length && !isLoading && (
				<EmptyMessage className="flex justify-center items-center h-full">{ emptyMessage }</EmptyMessage>
			) }
		</div>
	)
}
