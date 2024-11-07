"use client"

import { FC } from "react"
import { ChatItem } from "@/entities/chat-item"
import { useQuery } from "react-query"
import { useChatApi } from "@/widgets/chat-list/api/chat-list-api"
import { useParams } from "next/navigation"

type Props = {}

export const ChatList: FC<Props> = ({}) => {
	const { data: chats } = useChatApi()

	const { chat_id } = useParams()

	return (
		<section>
			<h1>Messages</h1>
			{chats?.data.data &&
				chats.data.data.map((chat) => (
					<ChatItem
						data={chat}
						isOpen={Number(chat_id) == chat.id}
						key={chat.id}
					/>
				))}
		</section>
	)
}
