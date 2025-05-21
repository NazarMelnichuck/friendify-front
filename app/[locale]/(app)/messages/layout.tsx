"use client"

import React from "react"
import { ChatList } from "@/widgets/chat-list"
import { Block, ViewportLimiter } from "@/shared"

type Props = {
	children: React.ReactNode
}

export default function Layout({ children }: Props) {
	return (
		<ViewportLimiter>
			<Block
				classNames={{
					root: "h-full !p-0",
					container: "md:grid md:grid-cols-[minmax(80px,_auto)_1fr] h-full overflow-hidden",
				}}
			>
				<ChatList />
				{ children }
			</Block>
		</ViewportLimiter>
	)
}
