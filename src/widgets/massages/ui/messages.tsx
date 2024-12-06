"use client"

import { FC, Fragment, useEffect, useState } from "react"
import { useParams } from "next/navigation"

import { MessageItem } from "@/entities/massage-item"
import { MessageInput } from "@/feature/send-massage/ui/massage-input"
import { useGetMessageWs } from "@/widgets/massages/api/use-get-message-ws"

import { Message, useGetMessagesApi } from "@/widgets/massages/api/use-get-messages-api"
import { compareMessageDate } from "@/widgets/massages/model/compare-message-date"
import { MassagesInner } from "@/widgets/massages/ui/components/massages-inner"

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
			<div className="flex items-center gap-4 w-full p-3 bg-white">
				<img src={data?.data.friend.image} className="w-10 h-10 rounded-full object-cover" alt="avatar" />
				<span className="">{data?.data.friend.username}</span>
			</div>
			<div className="flex flex-col-reverse p-5 flex-grow h-1 overflow-y-auto">
				<div className="flex flex-col gap-2">{messages && <MassagesInner messages={messages} />}</div>
			</div>
			<MessageInput chat_id={chat_id} />
		</div>
	)
}
