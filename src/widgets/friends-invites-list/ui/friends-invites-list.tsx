"use client"

import { FC, useState } from "react"
import { UsersBlock } from "@/shared"
import { UserItem } from "@/entities/user-item"
import { AcceptButton } from "@/feature/follow-button"
import { useFriendsInvitesListApi } from "../api/use-friends-invites-list-api"

type Props = {}

export const FriendsInvitesList: FC<Props> = ({}) => {
	const [pageValue, setPageValue] = useState<number>()
	const [searchValue, setSearchValue] = useState<string>()

	const { data } = useFriendsInvitesListApi({
		page: pageValue,
		q: searchValue,
	})

	return (
		<UsersBlock
			paginationMeta={data?.data.meta}
			emptyMessage={"You haven`t invites"}
			search={{
				onChange: (value) => setSearchValue(value),
			}}
			getCurrentPage={(page) => setPageValue(page)}
		>
			{data?.data.data.map((user) => (
				<UserItem
					key={user.id}
					data={user}
					color="lighter"
					followButton={
						<AcceptButton
							userId={user.id}
							friendStatus={user.friend_status}
						/>
					}
				/>
			))}
		</UsersBlock>
	)
}
