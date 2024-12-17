"use client"

import { UsersBlockProvider } from "@/widgets/users-block"
import { FriendsInvitesList } from "@/app/(app)/friends/invites/components/friends-invites-list/ui/friends-invites-list"

export default function FriendsInvitesPage() {
	return (
		<UsersBlockProvider>
			<FriendsInvitesList />
		</UsersBlockProvider>
	)
}
