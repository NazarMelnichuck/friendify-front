import { FC } from "react"

import { useGetUsersApi } from "@/app/(app)/users/components/users-list/api/get-users-api"
import { UsersBlock, useUsersBlockContext } from "@/widgets/users-block"

export const UsersList: FC = () => {
	const {
		page,
		searchValue,
	} = useUsersBlockContext()

	const { data: usersData } = useGetUsersApi({
		page: page,
		q: searchValue
	})

	return (
		<UsersBlock
			usersApiData={ usersData?.data.data }
			paginationMeta={ usersData?.data.meta }
			emptyMessage="No users found"
		/>
	)
}