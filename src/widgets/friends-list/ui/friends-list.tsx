"use client"

import { FC } from "react"
import { UserItem } from "@/entities/user-item"
import { useFriendsListApi } from "../api/use-friends-list-api"
import { AcceptButton, FollowButton } from "@/feature/follow-button"
import { UsersBlock } from "@/shared"
import { useFriendsInvitesListApi } from "../api/use-friends-invites-list-api"
import { useFriendsRequestsListApi } from "../api/use-friends-requests-list-api"
import { CustomTabs } from "@/shared/ui/tabs"
import { Tabs } from "@mantine/core"

export const FriendsList: FC = ({}) => {
	const { data: friendsData } = useFriendsListApi()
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
	]

	return (
		<CustomTabs tabs={tabs}>
			<Tabs.Panel value="friends">
				<UsersBlock paginationMeta={friendsData?.data.meta}>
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
			</Tabs.Panel>

			<Tabs.Panel value="invites">
				<UsersBlock paginationMeta={friendsInvitesData?.data.meta}>
					{friendsInvitesData?.data.data.map((user) => (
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
			</Tabs.Panel>

			<Tabs.Panel value="requests">
				<UsersBlock paginationMeta={friendsRequestData?.data.meta}>
					{friendsRequestData?.data.data.map((user) => (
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
			</Tabs.Panel>
		</CustomTabs>
	)
}
