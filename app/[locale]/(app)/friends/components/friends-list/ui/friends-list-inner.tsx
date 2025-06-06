"use client"

import { FC } from "react"

import { useFriendsListApi } from "../api/use-friends-list-api"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"
import { useTranslations } from "next-intl"

export const FriendsListInner: FC = () => {
	const t = useTranslations("Friends")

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
			emptyMessage={ t("Search.All.notFound") }
			searchPlaceholder={ t("Search.All.placeholder") }
			removeOnFriendStatusChange
		/>
	)
}
