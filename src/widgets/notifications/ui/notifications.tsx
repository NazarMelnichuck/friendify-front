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
	const { id } = useUserStore()

	useEffect(() => {
		if (Echo && id) {
			Echo.private("App.Models.User." + id)
				.notification((notification: MassageNotificationsProps) => {
					console.log(notification)
					toast((t) => (
						<NewMassageToast {...notification} />
					), {
						position: "bottom-right"
					});
				})
		}
	}, [Echo, id])

	return <Toaster />
}