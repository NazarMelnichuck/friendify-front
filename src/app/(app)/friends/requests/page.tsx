"use client"

import {
	FriendsRequestsList
} from "@/app/(app)/friends/requests/components/friends-requests-list/ui/friends-requests-list"
import { UsersBlockProvider } from "@/widgets/users-block"

export default function FriendsRequestsPage() {
	return (
		<UsersBlockProvider>
			<FriendsRequestsList />
		</UsersBlockProvider>
	)
};