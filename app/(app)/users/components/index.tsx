"use client"

import { FC } from "react"
import { UsersListInner } from "./users-list/ui/users-list-inner"
import { UsersBlockProvider } from "@/widgets/users-block"

export const UsersList: FC = () => {
	return (
		<UsersBlockProvider>
			<UsersListInner />
		</UsersBlockProvider>
	)
}