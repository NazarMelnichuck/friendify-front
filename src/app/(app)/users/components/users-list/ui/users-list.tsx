import { FC } from "react"

import { useGetUsersApi } from "@/app/(app)/users/components/users-list/api/get-users-api"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"

export const UsersList: FC = () => {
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
			emptyMessage="No users found"
		/>
	)
}