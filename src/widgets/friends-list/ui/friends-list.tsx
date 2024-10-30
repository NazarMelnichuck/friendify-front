"use client"

import { FC } from "react"
import { UserItem } from "@/entities/user-item"
import { useFriendsList } from "@/widgets/friends-list/api/use-friends-list"
import { AcceptButton, FollowButton } from "@/feature/follow-button"
import { UsersBlock } from "@/shared"

export const FriendsList: FC = ({}) => {
	const { data: friendsListData } = useFriendsList()

	return (
		<UsersBlock>
			{friendsListData?.data.data.map((user) => (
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
