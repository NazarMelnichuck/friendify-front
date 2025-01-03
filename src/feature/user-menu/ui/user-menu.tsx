"use client"

import { FC, useEffect } from "react"
import { NavLink, useUserStore } from "@/shared"
import { useGetMeApi } from "@/feature/user-menu/api/use-get-me-api"
import { useGetOnlineUsersWs } from "@/feature/user-menu/api/use-get-online-users-ws"
import { useCsrfToken } from "@/feature/user-menu/api/use-csrf-token"

export const UserMenu: FC = () => {
	const { data: user } = useGetMeApi()
	useGetOnlineUsersWs()
	useCsrfToken()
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
		<NavLink
			href="/profile"
			className="!flex items-center gap-3 -md:!p-0 -md:!rounded-full"
			variant="primary"
		>
			<img
				src={
					user.data.image ||
				"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnSA1zygA3rubv-VK0DrVcQ02Po79kJhXo_A&s"
				}
				alt="avatar"
				className="w-full h-full md:w-[46px] md:h-[46px] rounded-full"
			/>
			<span className="text-base font-medium text-gray-900 truncate -md:hidden">{ user.data.username }</span>
		</NavLink>
	)
}
