"use client"

import { FC } from "react"
import { UsersBlock } from "@/shared"
import { UserItem } from "@/entities/user-item"
import { AcceptButton } from "@/feature/follow-button"
import { useFriendsInvitesListApi } from "../api/use-friends-invites-list-api"

type Props = {};

export const FriendsInvitesList: FC<Props> = ({}) => {
	const { data } = useFriendsInvitesListApi()

	return (
		<UsersBlock
			paginationMeta={data?.data.meta}
			emptyMessage={"You haven`t invites"}
		>
			{data?.data.data.map((user) => (
				<UserItem
					key={user.id}
					data={user}
					color="lighter"
					followButton={
						<AcceptButton
							userId={user.id}
							friendStatus={user.friend_status}
						/>
					}
				/>
			))}
		</UsersBlock>
	)
}