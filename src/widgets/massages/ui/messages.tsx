"use client"

import { FC, useEffect, useState } from "react"
import { useParams } from "next/navigation"

import { MessageInput } from "@/feature/send-massage/ui/massage-input"
import { useGetMessageWs } from "@/widgets/massages/api/use-get-message-ws"

import { Message, useGetMessagesApi } from "@/widgets/massages/api/use-get-messages-api"
import { MassagesInner } from "@/widgets/massages/ui/components/massages-inner"
import { TypingMessage } from "@/feature/typing-message"
import { MessagesHeader } from "@/widgets/massages/ui/components/messages-header"

export const Messages: FC = () => {
	const [ messages, setMessages ] = useState<Message[]>()

	const { username } = useParams<{ username: string }>()

	const { data, isFetching } = useGetMessagesApi(username)
	const newMessage = useGetMessageWs({ chatId: data?.chat_id })

	useEffect(() => {
		if (data && data.data) {
			setMessages(data.data)
		}
	}, [ data ])

	useEffect(() => {
		if (newMessage) {
			setMessages((prev) => [ ...(prev || []), newMessage.message ])
		}
	}, [ newMessage ])

	if (!data || isFetching) {
		return null
	}

	return (
		<div className="flex flex-col h-full bg-green-200 dark:bg-blue-100/30">
			<MessagesHeader
				image={ data.friend.image }
				username={ data.friend.username }
			/>
			<div className="flex flex-col h-full relative">
				<div className="flex flex-col-reverse p-5 pb-8 flex-grow h-1 overflow-y-scroll">
					<div className="flex flex-col gap-2">
						{ messages && <MassagesInner messages={ messages } /> }
					</div>
				</div>
				<TypingMessage
					chatId={ data.chat_id }
					friend={ data.friend }
					classname="absolute bottom-[5px] left-[5px]"
				/>
			</div>
			<MessageInput
				chatId={ data.chat_id }
				friendId={ data.friend.id }
			/>
		</div>
	)
}
