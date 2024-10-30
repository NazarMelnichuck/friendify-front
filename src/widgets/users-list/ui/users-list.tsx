"use client"

import { FC } from "react"
import { useGetUsersApi } from "@/widgets/users-list/api/use-get-users-api"
import { FollowButton } from "@/feature/follow-button"
import { UsersBlock } from "@/shared"
import { UserItem } from "@/entities/user-item"

type Props = {}

export const UsersList: FC<Props> = ({}) => {
	const { data: usersData } = useGetUsersApi()

	return (
		<UsersBlock>
			{usersData?.data.data.map((user) => (
				<UserItem
					data={user}
					color="lighter"
					key={user.id}
					followButton={
						<FollowButton
							userId={user.id}
							friendStatus={user.friend_status}
						/>
					}
				/>
			))}
		</UsersBlock>
	)
}
