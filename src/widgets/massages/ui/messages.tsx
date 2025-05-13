"use client"

import { FC, useEffect, useState } from "react"
import { useParams } from "next/navigation"

import { MessageInput } from "@/feature/send-massage/ui/massage-input"
import { useGetMessageWs } from "@/widgets/massages/api/use-get-message-ws"
import { useGetReadMessagesApi } from "@/widgets/massages/api/use-get-read-messages-api"
import { MassagesInner } from "@/widgets/massages/ui/components/massages-inner"
import { TypingMessage } from "@/feature/typing-message"
import { MessagesHeader } from "@/widgets/massages/ui/components/messages-header"
import { useMessagesContext } from "@/widgets/massages/model/messages-provider"
import { ScrollButton } from "@/widgets/massages/ui/components/scroll-button"
import { useGetUnreadMessagesApi } from "@/widgets/massages/api/use-get-unread-messages-api"
import { useLastReadMessageApi } from "@/widgets/massages/api/use-last-read-message-api"
import { checkIsNewMessageScrolled } from "@/widgets/massages/lib/check-is-new-message-scrolled"
import { useScrollBottomMessagesApi } from "@/widgets/massages/api/use-scroll-bottom-messages-api"
import { useUserStore } from "@/shared"
import { useNotificationsStore } from "@/shared/stores"
import { MessageRefused } from "@/widgets/massages/ui/components/message-refused"

export const Messages: FC = () => {
	const [ pageRead, setPageRead ] = useState(1)
	const [ pageUnread, setPageUnread ] = useState(1)

	const [ isManualUpdate, setIsManualUpdate ] = useState(false);

	const { username } = useParams<{ username: string }>()

	const { user } = useUserStore()

	const {
		data: readData,
		isFetching: isReadFetching,
		refetch: refetchReadApi,
	} = useGetReadMessagesApi(username, pageRead)

	const {
		data: unreadData,
		isFetching: isUnreadFetching,
	} = useGetUnreadMessagesApi(username, pageUnread)

	const { mutate: updateLastReadMessage } = useLastReadMessageApi()

	const { mutate: scrollBottomApi } = useScrollBottomMessagesApi()

	const newMessage = useGetMessageWs({ chatId: readData?.chat_id })

	const {
		messagesIsAllowed,
		setMessagesIsAllowed,
		messages,
		newMessagesCount,
		setMessagesHandler,
		setIsNewMyMessage,
		setNewMessagesHandler,
		isScrollButtonVisible,
		scrollMessagesHandle,
		messagesContainerRef,
		deleteAllMessagesHandle
	} = useMessagesContext(readData?.chat_id, readData?.friend.friend_status)

	console.log(messagesIsAllowed)

	const { chat } = useNotificationsStore()

	useEffect(() => {
		const onUnloadHandle = () => {
			updateLastReadMessage({ username })
		}

		window.addEventListener("beforeunload", onUnloadHandle)

		return () => {
			updateLastReadMessage({ username })
			window.removeEventListener("beforeunload", onUnloadHandle)
		}
	}, [ username ])

	useEffect(() => {
		if (user.id === null) return;

		if (isManualUpdate) {
			setIsManualUpdate(false);
			return;
		}

		if (readData && unreadData) {
			setMessagesHandler(readData.data, unreadData.data);

			if (unreadData.chat_id) {
				chat.fixUnreadCount(unreadData.chat_id, unreadData.unread_messages_ids);
			}
		}
	}, [ readData, unreadData, user.id ])

	useEffect(() => {
		if (newMessage) {
			setNewMessagesHandler(newMessage.message)
		}
	}, [ newMessage ])

	const scrollButtonHandle = () => {
		const isNewMessageScrolled = checkIsNewMessageScrolled(messagesContainerRef.current);

		if (isNewMessageScrolled && unreadData?.data.length) {
			deleteAllMessagesHandle();
			setIsManualUpdate(true);

			scrollBottomApi(
				{ chatId: readData?.chat_id as number },
				{
					onSuccess: () => {
						refetchReadApi().then(res => {
							if (!res.data) return;
							setMessagesHandler(res.data.data, []);
						});
					},
				}
			);

			scrollMessagesHandle("instant");
			chat.removeChat(readData?.chat_id as number);
		} else {
			scrollMessagesHandle("smooth");
		}
	}

	if (!readData || !unreadData) {
		return null
	}

	return (
		<div className="flex flex-col h-full bg-green-200 dark:bg-blue-100/30 overflow-hidden">
			<MessagesHeader
				image={ readData.friend.image }
				username={ readData.friend.username }
			/>
			<div className="flex flex-col h-full min-h-0 relative">
				{ messages && readData.chat_id ? (
					<MassagesInner
						messages={ messages }
						friend={ readData.friend }
						readMeta={ readData.meta }
						unreadMeta={ unreadData.meta }
						chatId={ readData.chat_id }
						isFetching={ isReadFetching || isUnreadFetching }
						onLoadTopMore={ setPageRead }
						onLoadBottomMore={ setPageUnread }
					/>
				) : (
					<p>Chat not found</p>
				) }
				<TypingMessage
					chatId={ readData.chat_id }
					friend={ readData.friend }
					classname="absolute bottom-[5px] left-[5px]"
				/>
				{ isScrollButtonVisible && (
					<ScrollButton
						newMessagesCount={ newMessagesCount }
						onClick={ scrollButtonHandle }
					/>
				) }
			</div>
			{
				messagesIsAllowed
					? (
						<MessageRefused
							id={ readData.friend.id }
							friendStatus={ readData.friend.friend_status }
							onMessageAllowed={ setMessagesIsAllowed }
						/>
					) : (
						<MessageInput
							chatId={ readData.chat_id }
							friendId={ readData.friend.id }
							onSubmit={ () => setIsNewMyMessage?.(true) }
						/>
					)
			}
		</div>
	)
}
