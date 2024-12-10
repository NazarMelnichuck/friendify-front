"use client"

import { FC, useEffect } from "react"

import { MenuComponent, useUserStore } from "@/shared"
import Link from "next/link"
import { Menu } from "@mantine/core"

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
	}, [user])

	if (!user) {
		return null
	}

	return (
		<MenuComponent
			triggerContent={
				<>
					<img
						src={
							user.data.image ||
							"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnSA1zygA3rubv-VK0DrVcQ02Po79kJhXo_A&s"
						}
						alt="avatar"
						className="w-8 h-8 rounded-full"
					/>
					<span className="ml-2 text-sm font-medium text-gray-900">{user.data.username}</span>
				</>
			}
			contentBody={
				<>
					<Menu.Item>
						<Link href="/profile">Profile</Link>
					</Menu.Item>
				</>
			}
			contentFooter={<span>Logout</span>}
		/>
	)
}
