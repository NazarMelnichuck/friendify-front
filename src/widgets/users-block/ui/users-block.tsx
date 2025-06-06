"use client"

import React, { FC, useEffect, useRef, useState } from "react"
import { EmptyMessage } from "@/shared"
import { SearchInput } from "@/feature/search-input"
import { useUsersBlockContext } from "@/widgets/users-block"
import { UserItem, UserItemSkeleton } from "@/entities/user-item"
import { FriendStatus, Meta, User } from "../../../../global"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"
import { useSkeleton } from "@/shared/ui/skeleton"
import { clsx } from "clsx"
import { IntersectionPagination } from "@/feature/intersection-pagination"

type Props = {
	usersApiData: User[] | null | undefined
	paginationMeta: Meta | null | undefined
	isLoading: boolean
	isFetching?: boolean
	skeletonsCount?: number
	emptyMessage?: string
	removeOnFriendStatusChange?: boolean
	searchPlaceholder?: string
}

export const UsersBlock: FC<Props> = ({
	usersApiData,
	paginationMeta,
	isLoading,
	skeletonsCount = 15,
	emptyMessage = "No data found",
	searchPlaceholder = "Search",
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

	const [ isInitialized, setIsInitialized ] = useState(false);

	const skeletons = useSkeleton({
		component: <UserItemSkeleton />,
		isLoading: isLoading && !users?.length,
		quantity: skeletonsCount
	})

	const fetchingSkeletons = useSkeleton({
		component: <UserItemSkeleton />,
		isLoading: isLoading && !!users?.length,
		quantity: 5
	})

	const containerRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (usersApiData) {
			setIsInitialized(true);
		}
	}, [ usersApiData ]);

	const onFriendStatusChange = (userId: number, newStatus: FriendStatus) => {
		updateUserStatus(userId, newStatus)

		if (removeOnFriendStatusChange) removeUserFromList(userId)
	}

	return (
		<div className="flex flex-col gap-5 h-full">
			<SearchInput
				placeholder={ searchPlaceholder }
				onEnter={ (value) => setSearchValue(value) }
			/>
			<div
				className={ clsx("overflow-y-scroll h-full", {
					"hidden": !users?.length && !isLoading
				}) }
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
					{ fetchingSkeletons }
					{ paginationMeta && !!users.length && (
						<IntersectionPagination
							scrollDirection="bottom"
							containerRef={ containerRef }
							paginationMeta={ paginationMeta }
							onLoadBottomMore={ (page) => setPage(page) }
						/>
					) }
				</div>
			</div>
			{ isInitialized && !isLoading && !users.length && (
				<EmptyMessage className="flex justify-center items-center h-full">
					{ emptyMessage }
				</EmptyMessage>
			) }
		</div>
	)
}
