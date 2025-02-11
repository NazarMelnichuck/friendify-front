"use client"

import {
	FriendsRequestsList
} from "./components/friends-requests-list/ui/friends-requests-list"
import { UsersBlockProvider } from "@/widgets/users-block"

export default function FriendsRequestsPage() {
	return (
		<UsersBlockProvider>
			<FriendsRequestsList />
		</UsersBlockProvider>
	)
};