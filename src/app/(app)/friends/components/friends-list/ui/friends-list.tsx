"use client"

import { FC } from "react"

import { UserItem } from "@/entities/user-item"
import { useFriendsListApi } from "../api/use-friends-list-api"
import { AcceptButton, FollowButton } from "@/feature/follow-button"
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
			usersApiData={friendsData?.data.data}
			paginationMeta={friendsData?.data.meta}
			emptyMessage="Friends not found"
		>
			{({ user }) => (
				<UserItem
					data={user}
					onlineIndicator={{
						isActive: user.friend_status?.status === FriendStatusValue.FRIEND,
						isOnline: onlineUsers.includes(user.id)
					}}
					actions={
						user.friend_status?.status === FriendStatusValue.PENDING && !user.friend_status.is_sender ? (
							<AcceptButton userId={user.id} friendStatus={user.friend_status} />
						) : (
							<FollowButton userId={user.id} friendStatus={user.friend_status} />
						)
					}
					key={user.id}
				/>
			)}
		</UsersBlock>
	)
}
