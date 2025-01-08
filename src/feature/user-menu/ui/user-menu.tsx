"use client"

import { FC, useEffect } from "react"
import { NavLink, UserImage, useUserStore } from "@/shared"
import { useGetMeApi } from "@/feature/user-menu/api/use-get-me-api"
import { useGetOnlineUsersWs } from "@/feature/user-menu/api/use-get-online-users-ws"
import { useCsrfToken } from "@/feature/user-menu/api/use-csrf-token"

export const UserMenu: FC = () => {
	// const { data: user } = useGetMeApi()
	// useCsrfToken()
	// useGetOnlineUsersWs()
	const { user } = useUserStore()

	// useEffect(() => {
	// 	if (user) {
	// 		setUser(user.data)
	// 	}
	// }, [ user ])

	if (!user) {
		return null
	}

	return (
		<NavLink
			href="/profile"
			className="!flex items-center gap-3 -md:!p-0 -md:!rounded-full"
			variant="primary"
		>
			<UserImage
				image={ user.image }
				username={ user.username }
				classNames={{
					root: "md:w-[46px] md:h-[46px]",
					image: "w-full h-full",
				}}
			/>
			<span className="text-base font-medium text-gray-900 truncate -md:hidden">{ user.username }</span>
		</NavLink>
	)
}
