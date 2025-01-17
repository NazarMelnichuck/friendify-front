"use client";

import toast, { Toaster } from "react-hot-toast"
import React, { useEffect } from "react"
import { useEcho } from "@/shared/lib/useEcho"
import { useUserStore } from "@/shared"
import { NewMassageToast } from "@/widgets/notifications/ui/components/new-massage-toast"
import { User } from "../../../../global"

enum NotificationTypes {
	NEW_MASSAGE = "new-massage"
}

type NotificationData = {
	type: string
	data: any
}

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
			Echo.private("users." + user.id)
				.notification((notification: NotificationData) => {
					console.log(notification)

					switch (notification.type) {
						case NotificationTypes.NEW_MASSAGE:
							const data = notification.data as MassageNotificationsProps

							const userChat = window.location.pathname.includes("/messages/" + data.friend.username)

							if (!userChat) {
								toast(() => (
									<NewMassageToast
										onClick={ () => toast.dismiss() }
										{ ...notification.data }
									/>
								));
							}
					}

				})
		}
	}, [ Echo, user ])

	return (
		<Toaster position="bottom-right" />
	)
}