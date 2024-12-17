"use client"

import { FriendsList } from "@/app/(app)/friends/components/friends-list/ui/friends-list"
import { UsersBlockProvider } from "@/widgets/users-block"

export default function Friends() {
	return (
		<UsersBlockProvider>
			<FriendsList />
		</UsersBlockProvider>
	);
};