"use client"

import { FC, useEffect } from "react"
import { useUserStore } from "@/shared"
import { useGetMeApi } from "@/feature/user-menu/api/use-get-me-api"
import { useGetOnlineUsersWs } from "@/feature/user-menu/api/use-get-online-users-ws"

export const UserMenu: FC = () => {
	const { data: user } = useGetMeApi()
	useGetOnlineUsersWs()
	const { setUser } = useUserStore()

	useEffect(() => {
		if (user) {
			setUser(user.data)
		}
	}, [ user ])

	if (!user) {
		return null
	}

	return (
		<div>
			<img
				src={
					user.data.image ||
				"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnSA1zygA3rubv-VK0DrVcQ02Po79kJhXo_A&s"
				}
				alt="avatar"
				className="w-[46px] h-[46px] rounded-full"
			/>
			{ /*<span className="ml-2 text-sm font-medium text-gray-900">{user.data.username}</span>*/ }
		</div>
	)
}
