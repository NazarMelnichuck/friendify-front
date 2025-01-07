"use client"

import { UsersBlockProvider } from "@/widgets/users-block"
import { UsersList } from "@/app/(app)/users/components/users-list/ui/users-list"
import { Suspense } from "react"

export default function Users() {
	return (
		<Suspense>
			<UsersBlockProvider>
				<UsersList />
			</UsersBlockProvider>
		</Suspense>
	)
}
