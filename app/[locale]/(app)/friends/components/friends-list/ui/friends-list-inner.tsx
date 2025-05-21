"use client"

import { FC } from "react"

import { useFriendsListApi } from "../api/use-friends-list-api"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"

export const FriendsListInner: FC = () => {
	const {
		page,
		searchValue,
	} = useUsersBlockContext()

	const { data, isLoading, isFetching } = useFriendsListApi({
		page: page,
		q: searchValue,
	})

	return (
		<UsersBlock
			usersApiData={ data?.data }
			paginationMeta={ data?.meta }
			isLoading={ isLoading }
			isFetching={ isFetching }
			emptyMessage="Friends not found"
			removeOnFriendStatusChange
		/>
	)
}
