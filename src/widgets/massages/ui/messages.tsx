"use client"

import { FC, useEffect, useState } from "react"
import { useParams } from "next/navigation"

import { MessageInput } from "@/feature/send-massage/ui/massage-input"
import { useGetMessageWs } from "@/widgets/massages/api/use-get-message-ws"

import { Message, useGetMessagesApi } from "@/widgets/massages/api/use-get-messages-api"
import { MassagesInner } from "@/widgets/massages/ui/components/massages-inner"
import { TypingMessage } from "@/feature/typing-message"
import { clsx } from "clsx"

export const Messages: FC = () => {
	const [messages, setMessages] = useState<Message[]>()

	const { username } = useParams<{ username: string }>()

	const { data, isFetching } = useGetMessagesApi(username)
	const newMessage = useGetMessageWs({ chatId: data?.data.chat_id })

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

	if (!data || isFetching) {
		return null
	}

	return (
		<div className="flex flex-col h-full bg-green-200">
			<div className="flex items-center gap-4 w-full p-3 bg-white">
				<img
					src={data?.data.friend.image}
					className="w-10 h-10 rounded-full object-cover"
					alt="avatar"
				/>
				<span className="">{data?.data.friend.username}</span>
			</div>
			<div className="flex flex-col h-full relative">
				<div className="flex flex-col-reverse p-5 pb-8 flex-grow h-1 overflow-y-auto">
					<div className="flex flex-col gap-2">
						{messages && <MassagesInner messages={messages} />}
					</div>
				</div>
				<TypingMessage
					chatId={data.data.chat_id}
					friend={data.data.friend}
					classname="absolute bottom-[5px] left-[5px]"
				/>
			</div>
			<MessageInput
				chatId={data.data.chat_id}
				friendId={data.data.friend.id}
			/>
		</div>
	)
}
