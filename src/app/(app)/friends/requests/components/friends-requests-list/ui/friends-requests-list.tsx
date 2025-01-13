"use client"

import { FC } from "react"
import { useFriendsRequestsListApi } from "../api/use-friends-requests-list-api"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"

export const FriendsRequestsList: FC = () => {
	const {
		page,
		searchValue
	} = useUsersBlockContext()

	const { data, isLoading, isFetching } = useFriendsRequestsListApi({
		page: page,
		q: searchValue
	})

	return (
		<UsersBlock
			usersApiData={ data?.data }
			paginationMeta={ data?.meta }
			isLoading={ isLoading }
			isFetching={ isFetching }
			skeletonsCount={ 5 }
			emptyMessage="You have no friend requests"
			removeOnFriendStatusChange
		/>
	)
}
