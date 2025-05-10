"use client"

import { FC } from "react"
import { FriendsListInner } from "./ui/friends-list-inner"
import { UsersBlockProvider } from "@/widgets/users-block"

export const FriendsList: FC = () => {
	return (
		<UsersBlockProvider>
			<FriendsListInner />
		</UsersBlockProvider>
	)
}