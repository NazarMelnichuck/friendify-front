"use client"

import { FC, useState } from "react"
import { UsersBlock } from "@/shared"
import { useFriendsRequestsListApi } from "../api/use-friends-requests-list-api"
import { UserItem } from "@/entities/user-item"
import { AcceptButton, FollowButton } from "@/feature/follow-button"

type Props = {}

export const FriendsRequestsList: FC<Props> = ({}) => {
	const [pageValue, setPageValue] = useState<number>()
	const [searchValue, setSearchValue] = useState<string>()

	const { data } = useFriendsRequestsListApi({
		page: pageValue,
		q: searchValue,
	})

	return (
		<UsersBlock
			paginationMeta={data?.data.meta}
			emptyMessage={"You haven`t requests"}
			search={{
				onChange: setSearchValue,
			}}
			getCurrentPage={setPageValue}
		>
			{data?.data.data.map((user) => (
				<UserItem
					key={user.id}
					data={user}
					color="lighter"
					followButton={
						<FollowButton
							userId={user.id}
							friendStatus={user.friend_status}
						/>
					}
				/>
			))}
		</UsersBlock>
	)
}
