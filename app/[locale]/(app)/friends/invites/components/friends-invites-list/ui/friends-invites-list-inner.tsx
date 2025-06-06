"use client"

import { FC } from "react"
import { useFriendsInvitesListApi } from "../api/use-friends-invites-list-api"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"
import { useTranslations } from "next-intl"

export const FriendsInvitesListInner: FC = () => {
	const t = useTranslations("Friends")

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
			emptyMessage={ t("Search.Invites.notFound") }
			searchPlaceholder={ t("Search.Invites.placeholder") }
			removeOnFriendStatusChange
		/>
	)
}
