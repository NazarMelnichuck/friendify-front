"use client"

import { FC } from "react"
import { useFriendsRequestsListApi } from "../api/use-friends-requests-list-api"
import { UserItem } from "@/entities/user-item"
import { AcceptButton, FollowButton } from "@/feature/follow-button"
import { FriendStatusValue } from "@/app/(app)/users/components/users-list/model/types"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"

export const FriendsRequestsList: FC = () => {
	const { page, searchValue, onlineUsers } = useUsersBlockContext()

	const { data: usersData } = useFriendsRequestsListApi({
		page: page,
		q: searchValue
	})

	return (
		<UsersBlock
			usersApiData={usersData?.data.data}
			paginationMeta={usersData?.data.meta}
			emptyMessage="You have no friend requests"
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
							<AcceptButton
								userId={user.id}
								friendStatus={user.friend_status}
							/>
						) : (
							<FollowButton
								userId={user.id}
								friendStatus={user.friend_status}
							/>
						)
					}
					key={user.id}
				/>
			)}
		</UsersBlock>
	)
}
