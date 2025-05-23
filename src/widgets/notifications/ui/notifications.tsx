"use client";

import { Toaster } from "react-hot-toast"
import React, { useEffect } from "react"
import { useEcho } from "@/shared/lib/useEcho"
import { useUserStore } from "@/shared"
import { NotificationBase } from "@/widgets/notifications/types/type"
import { FriendNotification, friendNotification } from "@/widgets/notifications/model/friend-notification"
import {
	MassageNotification,
	newMessageNotification
} from "@/widgets/notifications/model/new-message-notification"
import { useTranslations } from "next-intl"

enum NotificationTypes {
	MESSAGES = "App\\Notifications\\NewMessageNotification",
	FRIEND = "App\\Notifications\\FriendNotification"
}

export const Notifications = () => {
	const Echo = useEcho()
	const { user } = useUserStore()

	const t = useTranslations("Notifications.Friends")

	useEffect(() => {
		if (Echo && user.id) {
			Echo.private("users." + user.id)
				.notification((notification: NotificationBase) => {
					switch (notification.type) {
						case NotificationTypes.MESSAGES:
							newMessageNotification(notification as MassageNotification)
							break
						case NotificationTypes.FRIEND:
							friendNotification({ ...notification, t: t } as FriendNotification)
					}
				})
		}
	}, [ Echo, user ])

	return (
		<Toaster
			position="bottom-right"
			toastOptions={{
				className: "!bg-white !text-white !max-w-[500px]",
			}}
		/>
	)
}