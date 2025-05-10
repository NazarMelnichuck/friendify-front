"use client"

import { FC } from "react"
import { UsersBlockProvider } from "@/widgets/users-block"
import { FriendsRequestsListInner } from "./ui/friends-requests-list-inner"

export const FriendsRequestsList: FC = () => {
	return (
		<UsersBlockProvider>
			<FriendsRequestsListInner />
		</UsersBlockProvider>
	)
}