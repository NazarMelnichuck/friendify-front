"use client"

import { UsersList } from "@/widgets/users-list"
import { UserBlockProvider } from "@/widgets/users-block"

type Props = {}

export default function Users(props: Props) {
	return <UserBlockProvider><UsersList /></UserBlockProvider>
}
