
import { FC } from "react"
import { useFriendsRequestsListApi } from "../api/use-friends-requests-list-api"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"
import { useTranslations } from "next-intl"

export const FriendsRequestsListInner: FC = () => {
	const t = useTranslations("Friends")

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
			emptyMessage={ t("Search.Requests.notFound") }
			searchPlaceholder={ t("Search.Requests.placeholder") }
			removeOnFriendStatusChange
		/>
	)
}
