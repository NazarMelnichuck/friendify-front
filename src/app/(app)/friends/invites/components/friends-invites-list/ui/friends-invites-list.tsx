"use client"

import { FC } from "react"
import { useFriendsInvitesListApi } from "../api/use-friends-invites-list-api"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"

export const FriendsInvitesList: FC = () => {
	const {
		page,
		searchValue,
	} = useUsersBlockContext()

	const { data: usersData } = useFriendsInvitesListApi({
		page: page,
		q: searchValue,
	})

	return (
		<UsersBlock
			usersApiData={ usersData?.data.data }
			paginationMeta={ usersData?.data.meta }
			emptyMessage="You have no friend invites"
			removeOnFriendStatusChange
		/>
	)
}
