"use client"

import { FC } from "react"
import { useFriendsInvitesListApi } from "../api/use-friends-invites-list-api"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"

export const FriendsInvitesListInner: FC = () => {
	const {
		page,
		searchValue,
	} = useUsersBlockContext()

	const { data, isLoading, isFetching } = useFriendsInvitesListApi({
		page: page,
		q: searchValue,
	})

	return (
		<UsersBlock
			usersApiData={ data?.data }
			paginationMeta={ data?.meta }
			isLoading={ isLoading }
			isFetching={ isFetching }
			skeletonsCount={ 5 }
			emptyMessage="You have no friend invites"
			removeOnFriendStatusChange
		/>
	)
}
