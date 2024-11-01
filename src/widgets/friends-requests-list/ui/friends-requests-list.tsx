"use client"

import { FC } from "react"
import { UsersBlock } from "@/shared"
import { useFriendsRequestsListApi } from "../api/use-friends-requests-list-api"
import { UserItem } from "@/entities/user-item"
import { AcceptButton } from "@/feature/follow-button"

type Props = {};

export const FriendsRequestsList: FC<Props> = ({}) => {
	const { data } = useFriendsRequestsListApi()

	return (
		<UsersBlock
			paginationMeta={data?.data.meta}
			emptyMessage={"You haven`t requests"}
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