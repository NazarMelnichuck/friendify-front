"use client";

import toast, { Toaster } from "react-hot-toast"
import React, { useEffect } from "react"
import { useEcho } from "@/shared/lib/useEcho"
import { useUserStore } from "@/shared"
import { NewMassageToast } from "@/widgets/notifications/ui/components/new-massage-toast"
import { User } from "../../../../global"
import { NotificationBase } from "@/widgets/notifications/model/type"
import { FriendNotification, friendNotification } from "@/widgets/notifications/model/friend-notification"
import {
	MassageNotificationsProps,
	newMessageNotification
} from "@/widgets/notifications/model/new-message-notification"

enum NotificationTypes {
	MESSAGES = "App\\Notifications\\NewMessageNotification",
	FRIEND = "App\\Notifications\\FriendNotification"
}

export const Notifications = () => {
	const Echo = useEcho()
	const { user } = useUserStore()

	useEffect(() => {
		if (Echo && user.id) {
			Echo.private("users." + user.id)
				.notification((notification: NotificationBase) => {
					console.log(notification)

					switch (notification.type) {
						case NotificationTypes.MESSAGES:
							newMessageNotification(notification as MassageNotificationsProps)
							break
						case NotificationTypes.FRIEND:
							friendNotification(notification as FriendNotification)
					}

				})
		}
	}, [ Echo, user ])

	return (
		<Toaster
			position="bottom-right"
			toastOptions={{
				className: "!bg-white !text-white",
			}}
		/>
	)
}