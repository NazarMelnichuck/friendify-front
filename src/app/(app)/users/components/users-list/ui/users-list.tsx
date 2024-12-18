import { FC } from "react"

import { useGetUsersApi } from "@/app/(app)/users/components/users-list/api/get-users-api"
import { AcceptButton, FollowButton } from "@/feature/follow-button"
import { UserItem } from "@/entities/user-item"
import { FriendStatusValue } from "@/app/(app)/users/components/users-list/model/types"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"

export const UsersList: FC = () => {
	const {
		page,
		searchValue,
		onlineUsers
	} = useUsersBlockContext()

	const a = [ 1, 2, 3, 3 ]
	const { data: usersData } = useGetUsersApi({
		page: page,
		q: searchValue
	})

	return (
		<UsersBlock
			usersApiData={usersData?.data.data}
			paginationMeta={usersData?.data.meta}
			emptyMessage="No users found"
		>
			{({ user }) => (
				<UserItem
					data={user}
					onlineIndicator={{
						isActive: user.friend_status?.status === FriendStatusValue.FRIEND,
						isOnline: onlineUsers.includes(user.id)
					}}
					actions={
						user.friend_status?.status === FriendStatusValue.PENDING &&
						!user.friend_status.is_sender
							? (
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
