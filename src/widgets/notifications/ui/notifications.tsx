"use client";

import toast, { Toaster } from "react-hot-toast"
import React, { useEffect } from "react"
import { useEcho } from "@/shared/lib/useEcho"
import { useUserStore } from "@/shared"
import { NewMassageToast } from "@/widgets/notifications/ui/components/new-massage-toast"
import { User } from "../../../../global"

export type  MassageNotificationsProps = {
	id: number
	chat_id: number
	content: string
	massage_id: number
	type: string
	friend: User
}

export const Notifications = () => {
	const Echo = useEcho()
	const { user } = useUserStore()

	useEffect(() => {
		if (Echo && user.id) {
			Echo.private("App.Models.User." + user.id)
				.notification((notification: MassageNotificationsProps) => {
					const userChat = window.location.pathname.includes("/messages/" + notification.friend.username)

					if (!userChat) {
						toast(() => (
							<NewMassageToast
								onClick={ () => toast.dismiss() }
								{ ...notification }
							/>
						));
					}
				})
		}
	}, [ Echo, user ])

	return (
		<Toaster position="bottom-right" />
	)
}