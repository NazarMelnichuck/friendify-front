"use client"

import { FC, useState } from "react"
import { useGetUsersApi } from "@/widgets/users-list/api/use-get-users-api"
import { AcceptButton, FollowButton } from "@/feature/follow-button"
import { UsersBlock } from "@/shared"
import { UserItem } from "@/entities/user-item"
import { FriendStatusValue } from "@/widgets/users-list/model/types"

export const UsersList: FC = () => {
	const [page, setPage] = useState<number>()

	const { data: usersData } = useGetUsersApi({
		page: page,
	})

	return (
		<UsersBlock
			paginationMeta={usersData?.data.meta}
			getCurrentPage={(page) => setPage(page)}
			emptyMessage="No users found"
		>
			{usersData?.data.data.map((user) => (
				<UserItem
					data={user}
					color="lighter"
					key={user.id}
					followButton={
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
				/>
			))}
		</UsersBlock>
	)
}
