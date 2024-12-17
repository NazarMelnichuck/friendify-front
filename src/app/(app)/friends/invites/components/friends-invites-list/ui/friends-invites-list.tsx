"use client"

import { FC } from "react"
import { UserItem } from "@/entities/user-item"
import { AcceptButton, FollowButton } from "@/feature/follow-button"
import { useFriendsInvitesListApi } from "../api/use-friends-invites-list-api"
import { FriendStatusValue } from "@/app/(app)/users/components/users-list/model/types"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"

export const FriendsInvitesList: FC = () => {
	const {
		page,
		searchValue,
		onlineUsers
	} = useUsersBlockContext()

	const { data: usersData } = useFriendsInvitesListApi({
		page: page,
		q: searchValue,
	})

	return (
		<UsersBlock
			usersApiData={usersData?.data.data}
			paginationMeta={usersData?.data.meta}
			emptyMessage="You have no friend invites"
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
