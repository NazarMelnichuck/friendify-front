"use client"

import { FC, useState } from "react"
import { UserItem } from "@/entities/user-item"
import { useFriendsListApi } from "@/widgets/friends-list/api/use-friends-list-api"
import { AcceptButton, FollowButton } from "@/feature/follow-button"
import { UsersBlock } from "@/shared"
import { FloatingIndicator, Tabs } from "@mantine/core"
import styles from "./styles.module.scss"
import { useFriendsInvitesListApi } from "@/widgets/friends-list/api/use-friends-invites-list-api"
import { useFriendsRequestsListApi } from "@/widgets/friends-list/api/use-friends-requests-list-api"

export const FriendsList: FC = ({}) => {
	const [rootRef, setRootRef] = useState<HTMLDivElement | null>(null)
	const [value, setValue] = useState<string | null>("friends")
	const [controlsRefs, setControlsRefs] = useState<Record<string, HTMLButtonElement | null>>({})
	const setControlRef = (val: string) => (node: HTMLButtonElement) => {
		controlsRefs[val] = node
		setControlsRefs(controlsRefs)
	}

	const { data: friendsData } = useFriendsListApi()
	const { data: friendsInvitesData } = useFriendsInvitesListApi()
	const { data: friendsRequestData } = useFriendsRequestsListApi()

	return (
		<Tabs
			variant="none"
			value={value}
			onChange={setValue}
		>
			<Tabs.List
				ref={setRootRef}
				className={styles.list}
			>
				<Tabs.Tab
					value="friends"
					ref={setControlRef("friends")}
					className={styles.tab}
				>
					Friends
				</Tabs.Tab>
				<Tabs.Tab
					value="invites"
					ref={setControlRef("invites")}
					className={styles.tab}
				>
					Invites
				</Tabs.Tab>
				<Tabs.Tab
					value="requests"
					ref={setControlRef("requests")}
					className={styles.tab}
				>
					Requests
				</Tabs.Tab>

				<FloatingIndicator
					target={value ? controlsRefs[value] : null}
					parent={rootRef}
					className={styles.indicator}
				/>
			</Tabs.List>

			<Tabs.Panel value="friends">
				<UsersBlock>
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
				<UsersBlock>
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
				<UsersBlock>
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
		</Tabs>
	)
}
