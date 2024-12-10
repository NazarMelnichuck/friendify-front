"use client"

import { FC, useState } from "react"
import { UserItem } from "@/entities/user-item"
import { useFriendsListApi } from "../api/use-friends-list-api"
import { FollowButton } from "@/feature/follow-button"
import { UsersBlock } from "@/shared"
import { useOnlineUsersStore } from "@/shared/store/use-online-users-store"

export const FriendsList: FC = ({}) => {
	const [FriendsPage, setFriendsPage] = useState<number>()
	const [searchValue, setSearchValue] = useState<string>()
	const { users } = useOnlineUsersStore()

	const { data: friendsData } = useFriendsListApi({
		page: FriendsPage,
		q: searchValue,
	})

	return (
		<UsersBlock
			paginationMeta={friendsData?.data.meta}
			getCurrentPage={(page) => setFriendsPage(page)}
			emptyMessage={"No friends found"}
			search={{
				onChange: (value) => setSearchValue(value),
			}}
		>
			{friendsData?.data.data.map((user) => (
				<UserItem
					key={user.id}
					data={user}
					color="lighter"
					onlineIndicator={{
						isActive: true,
						isOnline: users.includes(user.id),
					}}
					followButton={<FollowButton userId={user.id} friendStatus={user.friend_status} />}
				/>
			))}
		</UsersBlock>
	)
}
