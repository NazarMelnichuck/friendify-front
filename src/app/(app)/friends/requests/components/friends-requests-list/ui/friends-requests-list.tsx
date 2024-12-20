"use client"

import { FC } from "react"
import { useFriendsRequestsListApi } from "../api/use-friends-requests-list-api"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"

export const FriendsRequestsList: FC = () => {
	const {
		page,
		searchValue
	} = useUsersBlockContext()

	const { data: usersData } = useFriendsRequestsListApi({
		page: page,
		q: searchValue
	})

	return (
		<UsersBlock
			usersApiData={ usersData?.data.data }
			paginationMeta={ usersData?.data.meta }
			emptyMessage="You have no friend requests"
			removeOnFriendStatusChange
		/>
	)
}
