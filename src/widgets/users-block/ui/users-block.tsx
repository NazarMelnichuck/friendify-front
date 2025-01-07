"use client"

import React, { FC, useEffect, useRef } from "react"
import { EmptyMessage } from "@/shared"
import { SearchInput } from "@/feature/search-input"
import { useUsersBlockContext } from "@/widgets/users-block"
import { IntersectionPagination } from "@/feature/intersection-pagination"
import { UserItem } from "@/entities/user-item"
import { FriendStatus, Meta, User } from "../../../../global"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"

type Props = {
	usersApiData: User[] | null | undefined
	paginationMeta: Meta | null | undefined
	emptyMessage?: string
	removeOnFriendStatusChange?: boolean
}

export const UsersBlock: FC<Props> = ({
	usersApiData,
	paginationMeta,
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
				className="flex flex-col gap-2 h-full m-[-10px] p-[10px] pb-0 mb-0 overflow-y-scroll"
				ref={ containerRef }
			>
				{ users.length ? (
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
				) : (
					<EmptyMessage className="flex justify-center items-center h-full">{ emptyMessage }</EmptyMessage>
				) }
				<IntersectionPagination
					containerRef={ containerRef }
					paginationMeta={ paginationMeta }
					onLoadMore={ (page) => setPage(page) }
				/>
			</div>
		</div>
	)
}
