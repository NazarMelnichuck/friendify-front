import React, { createContext, Dispatch, ReactNode, useContext, useEffect, useMemo, useRef, useState } from "react"
import { useUserStore } from "@/shared"
import { useNotificationsStore } from "@/shared/stores"
import { Message, MessageReadStatus } from "@/widgets/massages/model/types"
import { useMessageStatusWs } from "@/widgets/massages/api/use-message-status-ws"
import { checkIsNewMessageScrolled } from "@/widgets/massages/lib/check-is-new-message-scrolled"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"
import { FriendStatus } from "../../../../global"

type Props = {
	children: ReactNode
}

type MessagesContextType = {
	messagesContainerRef: React.MutableRefObject<HTMLDivElement | null>

	messagesIsAllowed: boolean
	setMessagesIsAllowed: Dispatch<React.SetStateAction<boolean>>
	
	pageRead: number
	setPageRead: Dispatch<React.SetStateAction<number>>

	pageUnread: number
	setPageUnread: Dispatch<React.SetStateAction<number>>

	setChatId: Dispatch<React.SetStateAction<number | null>>
	chatId: number | null

	messages: Message[]
	setMessagesHandler: (readData: Message | Message[], unreadData: Message[]) => void
	newMessagesCount: number
	setNewMessagesCount: Dispatch<React.SetStateAction<number>>
	deleteAllMessagesHandle: () => void

	setIsNewMyMessage: Dispatch<React.SetStateAction<boolean>>
	isNewMyMessage: boolean

	hasNewMessages: boolean
	newMessages: Message[]
	setNewMessagesHandler: (data: Message) => void

	firstUnreadId: number | null

	newMessageId: number | null

	isScrollButtonVisible: boolean
	containerScrollPos: number
	scrollMessagesHandle: (behavior: ScrollBehavior) => void
}

const MessagesContext = createContext<MessagesContextType | undefined>(undefined);

export const MessagesProvider = ({ children }: Props) => {
	const [ messagesIsAllowed, setMessagesIsAllowed ] = useState(false)

	const [ pageRead, setPageRead ] = useState(1)
	const [ pageUnread, setPageUnread ] = useState(1)

	const [ chatId, setChatId ] = useState<number | null>(null)

	const [ messages, setMessages ] = useState<Message[]>([])
	const [ newMessagesCount, setNewMessagesCount ] = useState(0)
	const [ hasNewMessages, setHasNewMessages ] = useState(false)

	const [ isNewMyMessage, setIsNewMyMessage ] = useState(false)
	const [ firstUnreadId, setFirstUnreadId ] = useState<number | null>(null);
	const [ newMessages, setNewMessages ] = useState<Message[]>([])

	const [ newMessageId, setNewMessageId ] = useState<number | null>(null)

	const [ isScrollButtonVisible, setIsScrollButtonVisible ] = useState(false)

	const [ containerScrollPos, setContainerScrollPos ] = useState(0)

	const messagesContainerRef = useRef<HTMLDivElement | null>(null)

	const newMessageStatus = useMessageStatusWs({ chatId })

	const { user: userMe } = useUserStore()

	useEffect(() => {
		setTimeout(() => {
			messagesContainerRef.current?.addEventListener("scroll", () => {
				if (messagesContainerRef.current) {
					const scrollTop = Math.abs(messagesContainerRef.current.scrollTop)

					setContainerScrollPos(scrollTop)

					setIsScrollButtonVisible(scrollTop > 50)

					if (scrollTop < 10 && scrollTop <= 0) {
						setNewMessages([])
					}
				}
			})
		}, 200);

		return () => {
			messagesContainerRef.current?.removeEventListener("scroll", () => {})
		}
	}, [ messagesContainerRef.current ])

	useEffect(() => {
		if (messagesContainerRef.current) {
			if (newMessages.length && messagesContainerRef.current.scrollTop < 0) {
				setIsScrollButtonVisible(true)
			}
		}
	}, [ newMessages ])

	useEffect(() => {
		if (newMessageStatus) {
			const { message_ids, read_status, is_read } = newMessageStatus;

			setMessages((prevMessages) =>
				prevMessages.map((message) => {
					if (message_ids.includes(message.id) || message.id <= Math.max(...message_ids)) {
						return { ...message, read_status, is_read };
					}
					return message;
				})
			);
		}
	}, [ newMessageStatus ]);

	const setMessagesHandler = (readData: Message | Message[], unreadData: Message[]) => {
		setMessages((prev) => {
			const newMessages = Array.isArray(readData) ? readData : [ readData ];

			const uniqueReadMessages = newMessages.filter(
				(message) => !prev.some((prevMessage) => prevMessage.id === message.id)
			);

			const uniqueUnreadMessages = unreadData.filter(
				(message) => !prev.some((prevMessage) => prevMessage.id === message.id)
			);

			if (unreadData.length) {
				setHasNewMessages(true)
			}

			if (uniqueReadMessages.length) {
				const data = [ ...uniqueReadMessages, ...uniqueUnreadMessages, ...prev ]
				hasNewMessagesHandler(data)
				return data;
			} else if (uniqueUnreadMessages.length) {
				const data = [ ...prev, ...uniqueReadMessages, ...uniqueUnreadMessages ]
				hasNewMessagesHandler(data)
				return [ ...prev, ...uniqueReadMessages, ...uniqueUnreadMessages ];
			} else {
				const data = [ ...prev, ...uniqueReadMessages, ...uniqueUnreadMessages ]
				hasNewMessagesHandler(data)
				return data
			}
		});
	};

	// const setMessagesHandler = (readData: Message | Message[], unreadData: Message[]) => {
	// 	setMessages((prev) => {
	// 		const currentMessages = [ ...prev ];
	// 		const newMessages = Array.isArray(readData) ? readData : [ readData ];
	//
	// 		const uniqueReadMessages = newMessages.filter(
	// 			(message) => !currentMessages.some((prevMessage) => prevMessage.id === message.id)
	// 		);
	//
	// 		const uniqueUnreadMessages = unreadData.filter(
	// 			(message) => !currentMessages.some((prevMessage) => prevMessage.id === message.id)
	// 		);
	//
	// 		if (unreadData.length) {
	// 			setHasNewMessages(true);
	// 		}
	//
	// 		const updatedMessages = [ ...uniqueReadMessages, ...uniqueUnreadMessages, ...currentMessages ];
	//
	// 		hasNewMessagesHandler(updatedMessages);
	// 		return updatedMessages;
	// 	});
	// };

	const setNewMessagesHandler = (data: Message) => {
		setMessages((prev) => [ ...prev, data ]);

		if (containerScrollPos > 0) {
			if ((data || messages.length) && userMe.id !== data.user.id) {
				hasNewMessagesHandler([ ...messages, data ])
				setNewMessages(prev => {
					if (prev.length) {
						setNewMessageId(prev[0].id)
					} else {
						setNewMessageId(data.id)
					}

					return [ ...prev, data ]
				})
			}
		}
	}

	const scrollMessagesHandle = (behavior: ScrollBehavior) => {
		const newMessageLabel = document.getElementById("new_message_label");
		const container = messagesContainerRef.current;

		const isNewMessageScrolled = checkIsNewMessageScrolled(container);

		if (newMessages?.length) {
			if (isNewMessageScrolled) {
				if (!container) return
				container.scrollTo({ top: container.scrollHeight, behavior: behavior });
			} else {
				if (!newMessageLabel) return
				newMessageLabel.scrollIntoView({ behavior: "smooth", block: "start" });
			}
		} else {
			if (!container) return
			container.scrollTo({ top: container.scrollHeight, behavior: behavior });
		}
	};

	const hasNewMessagesHandler = (data: Message[]) => {
		if (firstUnreadId === null) {
			const firstUnreadMessage = data.find(
				(message) => message.read_status === MessageReadStatus.UNREAD && !message.is_owner
			);

			if (firstUnreadMessage) {
				setFirstUnreadId(firstUnreadMessage.id);
			}
		}
	}

	const deleteAllMessagesHandle = () => {
		setMessages([])
		setNewMessages([])
	}

	const values = useMemo(() => ({
		messagesContainerRef,

		messagesIsAllowed,
		setMessagesIsAllowed,

		pageRead,
		setPageRead,

		pageUnread,
		setPageUnread,

		setChatId,
		chatId,

		messages,
		setMessagesHandler,
		newMessagesCount,
		setNewMessagesCount,
		deleteAllMessagesHandle,

		setIsNewMyMessage,
		isNewMyMessage,

		setNewMessagesHandler,
		newMessages,
		firstUnreadId,
		hasNewMessages,
		newMessageId,

		isScrollButtonVisible,
		containerScrollPos,
		scrollMessagesHandle
	}), [
		chatId,
		messages,
		newMessagesCount,
		isNewMyMessage,
		newMessages,
		firstUnreadId,
		hasNewMessages,
		newMessageId,
		isScrollButtonVisible,
		containerScrollPos,
	]);

	return (
		<MessagesContext.Provider value={ values }>
			{ children }
		</MessagesContext.Provider>
	)
}

/**
 * Hook for getting messages context
 * @param chatId param for initializing messages
 * @param friendStatus
 */
export const useMessagesContext = (chatId?: number | null, friendStatus?: FriendStatus | null) => {
	const context = useContext(MessagesContext);

	if (!context) {
		throw new Error("useMessagesContext must be used within a MessagesProvider")
	}

	const { chat } = useNotificationsStore();

	useEffect(() => {
		if (!friendStatus) return

		const messagesIsAllowed = friendStatus.status === FriendStatusValue.NOT_FRIEND ||
			 friendStatus.status === FriendStatusValue.PENDING

		context.setMessagesIsAllowed(messagesIsAllowed)
	}, [ friendStatus ])

	useEffect(() => {
		if (chatId) {
			context.setChatId(chatId);
			const chatItem = chat.chatItems.find((item) => item.id === chatId);
			context.setNewMessagesCount(chatItem?.total || 0);
		}
	}, [ chatId, chat.chatItems ]);

	return context
}