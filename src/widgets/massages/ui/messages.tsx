"use client"

import { FC, useEffect, useState } from "react"
import { useParams } from "next/navigation"

import { MessageItem } from "@/entities/massage-item"
import { MessageInput } from "@/feature/send-massage/ui/massage-input"
import { useGetMessageWs } from "@/widgets/massages/api/use-get-message-ws"

import {
	Message,
	useGetMessagesApi,
} from "@/widgets/massages/api/use-get-messages-api"

export const Messages: FC = ({}) => {
	const [messages, setMessages] = useState<Message[]>()

	const { chat_id } = useParams<{ chat_id: string }>()

	const { data } = useGetMessagesApi(chat_id)
	const newMessage = useGetMessageWs({ chatId: chat_id })

	useEffect(() => {
		if (data && data.data.data) {
			setMessages(data.data.data)
		}
	}, [data])

	useEffect(() => {
		if (newMessage) {
			setMessages((prev) => [...(prev || []), newMessage.message])
		}
	}, [newMessage])

	return (
		<div className="flex flex-col h-full bg-green-200">
			<div className="w-full p-3 bg-white">
				{/* <span className="text-[24px] text-white">{data?.data.name}</span> */}
			</div>
			<div className="flex flex-col-reverse p-5 flex-grow h-1 overflow-y-auto">
				<div className="flex flex-col gap-2">
					{messages?.map((item) => (
						<MessageItem data={item} key={item.id} />
					))}
				</div>
			</div>
			<MessageInput chat_id={chat_id} />
		</div>
	)
}
