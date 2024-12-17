"use client"

import { UsersBlockProvider } from "@/widgets/users-block"
import { UsersList } from "@/app/(app)/users/components/users-list/ui/users-list"

export default function Users() {
	return (
		<UsersBlockProvider>
			<UsersList />
		</UsersBlockProvider>
	)
}
