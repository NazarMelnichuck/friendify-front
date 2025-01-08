"use client"

import React, { FC, useEffect, useRef } from "react"
import { EmptyMessage } from "@/shared"
import { SearchInput } from "@/feature/search-input"
import { useUsersBlockContext } from "@/widgets/users-block"
import { IntersectionPagination } from "@/feature/intersection-pagination"
import { UserItem, UserItemSkeleton } from "@/entities/user-item"
import { FriendStatus, Meta, User } from "../../../../global"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"
import { useSkeleton } from "@/shared/ui/skeleton"

type Props = {
	usersApiData: User[] | null | undefined
	paginationMeta: Meta | null | undefined
	isLoading: boolean
	skeletonsCount?: number
	emptyMessage?: string
	removeOnFriendStatusChange?: boolean
}

export const UsersBlock: FC<Props> = ({
	usersApiData,
	paginationMeta,
	isLoading,
	skeletonsCount = 15,
	emptyMessage = "No data found",
	removeOnFriendStatusChange = false
}) => {
	const {
		users,
		setUsers,
		setPage,
		setSearchValue,
		onlineUsers,
		updateUserStatus,
		removeUserFromList
	} = useUsersBlockContext()

	const skeletons = useSkeleton({
		component: <UserItemSkeleton />,
		isLoading: isLoading,
		quantity: skeletonsCount
	})

	const containerRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (usersApiData) {
			setUsers((prev) => {
				const usersMap = new Map(prev.map((user) => [ user.id, user ]));

				usersApiData.forEach((newUser) => {
					usersMap.set(newUser.id, newUser);
				});

				return Array.from(usersMap.values());
			})
		}
	}, [ usersApiData ])

	const onFriendStatusChange = (userId: number, newStatus: FriendStatus) => {
		updateUserStatus(userId, newStatus)

		if (removeOnFriendStatusChange) removeUserFromList(userId)
	}

	return (
		<div className="flex flex-col gap-5 h-full">
			<SearchInput onEnter={ (value) => setSearchValue(value) } />
			<div
				className="overflow-y-scroll m-[-10px] p-[10px]"
				ref={ containerRef }
			>
				<div className="flex flex-col gap-2">
					{ skeletons }
					{ !!users.length && (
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
						<IntersectionPagination
							containerRef={ containerRef }
							paginationMeta={ paginationMeta }
							onLoadMore={ (page) => setPage(page) }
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
