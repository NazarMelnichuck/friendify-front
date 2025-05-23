import { FC } from "react"

import { useGetUsersApi } from "../api/get-users-api"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"
import { useTranslations } from "next-intl"

export const UsersListInner: FC = () => {
	const t = useTranslations("Users")

	const {
		page,
		searchValue,
	} = useUsersBlockContext()

	const { data, isLoading, isFetching } = useGetUsersApi({
		page: page,
		q: searchValue
	})

	return (
		<UsersBlock
			usersApiData={ data?.data }
			paginationMeta={ data?.meta }
			isLoading={ isLoading }
			isFetching={ isFetching }
			searchPlaceholder={ t("Search.placeholder") }
			emptyMessage={ t("Search.notFound") }
		/>
	)
}