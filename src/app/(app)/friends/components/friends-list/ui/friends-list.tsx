"use client"

import { FC } from "react"

import { useFriendsListApi } from "../api/use-friends-list-api"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"

export const FriendsList: FC = () => {
	const {
		page,
		searchValue,
	} = useUsersBlockContext()

	const { data: friendsData } = useFriendsListApi({
		page: page,
		q: searchValue,
	})

	return (
		<UsersBlock
			usersApiData={ friendsData?.data.data }
			paginationMeta={ friendsData?.data.meta }
			emptyMessage="Friends not found"
			removeOnFriendStatusChange
		/>
	)
}
