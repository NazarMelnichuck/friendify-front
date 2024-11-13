import React from "react"
import { ChatList } from "@/widgets/chat-list"

type Props = {
	children: React.ReactNode
}

export default function Layout({ children }: Props) {
	return (
		<div className="grid grid-cols-[300px_1fr] gap-5 h-full overflow-hidden">
			{/*<ChatList />*/}
			{children}
		</div>
	)
}
