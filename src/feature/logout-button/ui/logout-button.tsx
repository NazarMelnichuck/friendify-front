"use client"

import { FC } from "react"
import { Button } from "@/shared"
import { LogOut } from "lucide-react"
import { useLogoutApi } from "@/feature/logout-button/api/use-logout-api"

export const LogoutButton: FC = () => {
	const { mutate } = useLogoutApi()

	return (
		<Button
			variant="destructive"
			onClick={ () => mutate() }
		>
			<LogOut />
		</Button>
	)
}