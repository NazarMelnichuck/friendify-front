"use client"

import { FC, useEffect, useState } from "react"
import { useParams } from "next/navigation"

import { MessageInput } from "@/feature/send-massage/ui/massage-input"
import { useGetMessageWs } from "@/widgets/massages/api/use-get-message-ws"
import { useGetMessagesApi } from "@/widgets/massages/api/use-get-messages-api"
import { MassagesInner } from "@/widgets/massages/ui/components/massages-inner"
import { TypingMessage } from "@/feature/typing-message"
import { MessagesHeader } from "@/widgets/massages/ui/components/messages-header"
import { useMessagesContext } from "@/widgets/massages/model/messages-provider"
import { ScrollButton } from "@/widgets/massages/ui/components/scroll-button"

export const Messages: FC = () => {
	const [ page, setPage ] = useState(1)

	const { username } = useParams<{ username: string }>()

	const { data, isFetching } = useGetMessagesApi(username, page )
	const newMessage = useGetMessageWs({ chatId: data?.chat_id })

	const {
		messages,
		newMessages,
		setMessagesHandler,
		setIsNewMyMessage,
		setNewMessagesHandler,
		isScrollButtonVisible,
		scrollTFistNewMessageHandle,
	} = useMessagesContext()

	useEffect(() => {
		if (data && data.data) setMessagesHandler(data.data);
	}, [ data ]);

	useEffect(() => {
		if (newMessage) {
			setNewMessagesHandler(newMessage.message)
		}
	}, [ newMessage ]);

	if (!data) {
		return null
	}

	return (
		<div className="flex flex-col h-full bg-green-200 dark:bg-blue-100/30 overflow-hidden">
			<MessagesHeader
				image={ data.friend.image }
				username={ data.friend.username }
			/>
			<div className="flex flex-col h-full min-h-0 relative">
				{ messages && (
					<MassagesInner
						messages={ messages }
						meta={ data.meta }
						isFetching={ isFetching }
						onLoadMore={ () => setPage((prev) => prev + 1) }
					/>
				) }
				<TypingMessage
					chatId={ data.chat_id }
					friend={ data.friend }
					classname="absolute bottom-[5px] left-[5px]"
				/>
				{ isScrollButtonVisible && (
					<ScrollButton
						newMessagesCount={ newMessages.length }
						onClick={ scrollTFistNewMessageHandle }
					/>
				) }
			</div>
			<MessageInput
				chatId={ data.chat_id }
				friendId={ data.friend.id }
				onSubmit={ () => setIsNewMyMessage?.(true) }
			/>
		</div>
	)
}
