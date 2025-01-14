"use client"

import { UsersBlockProvider } from "@/widgets/users-block"
import { UsersList } from "@/app/(app)/users/components/users-list/ui/users-list"
import { Suspense } from "react"
import { ViewportLimiter } from "@/shared"

export default function Users() {
	return (
		<ViewportLimiter>
			<Suspense>
				<UsersBlockProvider>
					<UsersList />
				</UsersBlockProvider>
			</Suspense>
		</ViewportLimiter>
	)
}
