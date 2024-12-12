"use client"

import { FC } from "react"
import { clsx } from "clsx"
import { useParams } from "next/navigation"

import { ChatItem } from "@/entities/chat-item"

import { useChatApi } from "@/widgets/chat-list/api/chat-list-api"
import { useOnlineUsersStore } from "@/shared/store/use-online-users-store"

type Props = {
	className?: string
}

export const ChatList: FC<Props> = ({ className }) => {
	const { data: chats } = useChatApi()
	const { users } = useOnlineUsersStore()

	const { username } = useParams()

	return (
		<div className={clsx("w-[25vw] min-w-[300px] border-r border-gray-border", className)}>
			{chats?.data.data &&
				chats.data.data.map((chat) => (
					<ChatItem
						data={chat}
						isOpen={username === chat.friend.username}
						isOnline={users.includes(chat.friend.id)}
						key={chat.id}
					/>
				))}
		</div>
	)
}
