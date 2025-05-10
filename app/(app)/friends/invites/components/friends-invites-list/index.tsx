"use client"

import { FC } from "react"
import { FriendsInvitesListInner } from "./ui/friends-invites-list-inner"
import { UsersBlockProvider } from "@/widgets/users-block"

export const FriendsInvitesList: FC = () => {
	return (
		<UsersBlockProvider>
			<FriendsInvitesListInner />
		</UsersBlockProvider>
	)
}