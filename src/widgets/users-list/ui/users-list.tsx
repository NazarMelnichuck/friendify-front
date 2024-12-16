"use client"

import { FC, useState } from "react"
import { useGetUsersApi } from "@/widgets/users-list/api/get-users-api"
import { AcceptButton, FollowButton } from "@/feature/follow-button"
import { UsersBlock } from "@/shared"
import { UserItem } from "@/entities/user-item"
import { FriendStatusValue } from "@/widgets/users-list/model/types"
import { useOnlineUsersStore } from "@/shared/store/use-online-users-store"
import { useSearchParams } from "next/navigation"

export const UsersList: FC = () => {
	const searchParams = useSearchParams()
	const pageParam = searchParams.get("page")
	const qParam = searchParams.get("q")

	const [page, setPage] = useState(Number(pageParam) || 1)
	const [searchValue, setSearchValue] = useState(qParam)

	const { users } = useOnlineUsersStore()

	const { data: usersData } = useGetUsersApi({
		page: page,
		q: searchValue,
	})

	return (
		<UsersBlock
			paginationMeta={usersData?.data.meta}
			getCurrentPage={(page) => setPage(page)}
			emptyMessage="No users found"
			search={{
				onEnter: (value) => setSearchValue(value),
			}}
			isUrlSync={false}
		>
			{usersData?.data.data.map((user) => (
				<UserItem
					data={user}
					color="lighter"
					key={user.id}
					onlineIndicator={{
						isActive: user.friend_status?.status === FriendStatusValue.FRIEND,
						isOnline: users.includes(user.id),
					}}
					actions={
						user.friend_status?.status === FriendStatusValue.PENDING && !user.friend_status.is_sender ? (
							<AcceptButton userId={user.id} friendStatus={user.friend_status} />
						) : (
							<FollowButton userId={user.id} friendStatus={user.friend_status} />
						)
					}
				/>
			))}
		</UsersBlock>
	)
}
