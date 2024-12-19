"use client"

import { FC } from "react"

import { UserItem } from "@/entities/user-item"
import { useFriendsListApi } from "../api/use-friends-list-api"
import { FriendStatusValue } from "@/app/(app)/users/components/users-list/model/types"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"

export const FriendsList: FC = () => {
	const {
		page,
		searchValue,
		onlineUsers
	} = useUsersBlockContext()

	const { data: friendsData } = useFriendsListApi({
		page: page,
		q: searchValue,
	})

	return (
		<UsersBlock
			usersApiData={ friendsData?.data.data }
			paginationMeta={ friendsData?.data.meta }
			emptyMessage="Friends not found"
		>
			{({ user }) => (
				<UserItem
					data={ user }
					onlineIndicator={{
						isActive: user.friend_status?.status === FriendStatusValue.FRIEND,
						isOnline: onlineUsers.includes(user.id)
					}}
					key={ user.id }
				/>
			)}
		</UsersBlock>
	)
}
