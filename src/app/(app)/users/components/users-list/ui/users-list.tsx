import { FC } from "react"

import { useGetUsersApi } from "@/app/(app)/users/components/users-list/api/get-users-api"
import { UserItem } from "@/entities/user-item"
import { FriendStatusValue } from "@/app/(app)/users/components/users-list/model/types"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"

export const UsersList: FC = () => {
	const {
		page,
		searchValue,
		onlineUsers
	} = useUsersBlockContext()

	const { data: usersData } = useGetUsersApi({
		page: page,
		q: searchValue
	})

	return (
		<UsersBlock
			usersApiData={ usersData?.data.data }
			paginationMeta={ usersData?.data.meta }
			emptyMessage="No users found"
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
