"use client"

import { FC, useState } from "react"
import { UserItem } from "@/entities/user-item"
import { useFriendsListApi } from "../api/use-friends-list-api"
import { AcceptButton, FollowButton } from "@/feature/follow-button"
import { NavLink, UsersBlock } from "@/shared"
import { useFriendsInvitesListApi } from "../../friends-invites-list/api/use-friends-invites-list-api"
import { useFriendsRequestsListApi } from "../../friends-requests-list/api/use-friends-requests-list-api"
import { CustomTabs } from "@/shared/ui/tabs"
import { Tabs } from "@mantine/core"

export const FriendsList: FC = ({}) => {
	const [FriendsPage, setFriendsPage] = useState<number>()
	const [searchValue, setSearchValue] = useState<string>()
	
	const { data: friendsData } = useFriendsListApi({ page: FriendsPage })
	const { data: friendsInvitesData } = useFriendsInvitesListApi()
	const { data: friendsRequestData } = useFriendsRequestsListApi()

	const tabs = [
		{
			value: "friends",
			label: "Friends",
		},
		{
			value: "invites",
			label: "Invites",
		},
		{
			value: "requests",
			label: "Requests",
		},
		{
			value: "test",
			label: <NavLink href="/">Test</NavLink>,
		},
	]

	return (
		<UsersBlock
			paginationMeta={friendsData?.data.meta}
			getCurrentPage={(page) => setFriendsPage(page)}
			emptyMessage={"No friends found"}
			search={{
				onChange: (value) => setSearchValue(value),
			}}
		>
			{friendsData?.data.data.map((user) => (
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

	// return (
	// 	<CustomTabs
	// 		tabs={tabs}
	// 		classNames={{
	// 			root: "flex flex-col h-full",
	// 			panel: "flex flex-col h-full overflow-hidden"
	// 		}}
	// 	>
	// 		<Tabs.Panel value="friends">
	// 			<UsersBlock
	// 				paginationMeta={friendsData?.data.meta}
	// 				getCurrentPage={(page) => setFriendsPage(page)}
	// 				emptyMessage={"No friends found"}
	// 				search={{
	// 					onChange: (value) => setSearchValue(value),
	// 				}}
	// 			>
	// 				{friendsData?.data.data.map((user) => (
	// 					<UserItem
	// 						key={user.id}
	// 						data={user}
	// 						color="lighter"
	// 						followButton={
	// 							<FollowButton
	// 								userId={user.id}
	// 								friendStatus={user.friend_status}
	// 							/>
	// 						}
	// 					/>
	// 				))}
	// 			</UsersBlock>
	// 		</Tabs.Panel>
	//
	// 		<Tabs.Panel value="invites">
	// 			<UsersBlock
	// 				paginationMeta={friendsInvitesData?.data.meta}
	// 				emptyMessage={"You haven`t invites"}
	// 			>
	// 				{friendsInvitesData?.data.data.map((user) => (
	// 					<UserItem
	// 						key={user.id}
	// 						data={user}
	// 						color="lighter"
	// 						followButton={
	// 							<AcceptButton
	// 								userId={user.id}
	// 								friendStatus={user.friend_status}
	// 							/>
	// 						}
	// 					/>
	// 				))}
	// 			</UsersBlock>
	// 		</Tabs.Panel>
	//
	// 		<Tabs.Panel value="requests">
	// 			<UsersBlock
	// 				paginationMeta={friendsRequestData?.data.meta}
	// 				emptyMessage={"You haven`t requests"}
	// 			>
	// 				{friendsRequestData?.data.data.map((user) => (
	// 					<UserItem
	// 						key={user.id}
	// 						data={user}
	// 						color="lighter"
	// 						followButton={
	// 							<AcceptButton
	// 								userId={user.id}
	// 								friendStatus={user.friend_status}
	// 							/>
	// 						}
	// 					/>
	// 				))}
	// 			</UsersBlock>
	// 		</Tabs.Panel>
	// 	</CustomTabs>
	// )
}
