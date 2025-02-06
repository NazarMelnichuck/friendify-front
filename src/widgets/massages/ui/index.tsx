"use client"

import { FC, useRef } from "react"
import { MessagesProvider } from "@/widgets/massages/model/messages-provider"
import { Messages } from "@/widgets/massages/ui/messages"

export const Index: FC = () => {
	return (
		<MessagesProvider>
			<Messages />
		</MessagesProvider>
	)
}