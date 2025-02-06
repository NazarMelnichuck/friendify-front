import React, { createContext, Dispatch, ReactNode, useContext, useEffect, useRef, useState } from "react"
import { Message } from "@/widgets/massages/api/use-get-messages-api"
import { useUserStore } from "@/shared"

type Props = {
	children: ReactNode
}

type MessagesContextType = {
	messagesContainerRef: React.MutableRefObject<HTMLDivElement | null>

	messages: Message[]
	setMessagesHandler: (data: Message | Message[]) => void

	setIsNewMyMessage: Dispatch<React.SetStateAction<boolean>>
	isNewMyMessage: boolean

	newMessages: Message[]
	setNewMessagesHandler: (data: Message) => void

	newMessageId: number | null

	isScrollButtonVisible: boolean
	containerScrollPos: number
	scrollTFistNewMessageHandle: () => void
}

const MessagesContext = createContext<MessagesContextType | undefined>(undefined);

export const MessagesProvider = ({ children }: Props) => {
	const [ messages, setMessages ] = useState<Message[]>([])

	const [ isNewMyMessage, setIsNewMyMessage ] = useState(false)
	const [ newMessages, setNewMessages ] = useState<Message[]>([])

	const [ newMessageId, setNewMessageId ] = useState<number | null>(null)

	const [ isScrollButtonVisible, setIsScrollButtonVisible ] = useState(false)

	const [ containerScrollPos, setContainerScrollPos ] = useState(0)

	const messagesContainerRef = useRef<HTMLDivElement | null>(null)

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

	const setMessagesHandler = (data: Message | Message[]) => {
		setMessages((prev) => {
			const newMessages = Array.isArray(data) ? data : [ data ];

			const uniqueMessages = newMessages.filter(
				(message) => !prev.some((prevMessage) => prevMessage.id === message.id)
			);

			return [ ...uniqueMessages, ...prev ];
		});
	}

	const setNewMessagesHandler = (data: Message) => {
		setMessages((prev) => [ ...prev, data ]);

		if (containerScrollPos > 0) {
			if ((data || messages.length) && userMe.id !== data.user.id) {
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

	const scrollTFistNewMessageHandle = () => {
		const element = document.getElementById("new_message_label");
		const container = messagesContainerRef.current;

		if (newMessages?.length && container) {
			if (element) {
				const elementTop = element.getBoundingClientRect().top;
				const containerTop = container.getBoundingClientRect().top;

				// If the element is above the container
				if (elementTop < containerTop) {
					container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
				} else {
					element.scrollIntoView({ behavior: "smooth", block: "start" });
					setIsScrollButtonVisible(false)
				}
			}
		} else {
			if (messagesContainerRef.current) {
				messagesContainerRef.current.scrollTo(0, 0)
			}
		}
	}

	const values = {
		messagesContainerRef,

		messages,
		setMessagesHandler,

		setIsNewMyMessage,
		isNewMyMessage,

		setNewMessagesHandler,
		newMessages,

		newMessageId,

		isScrollButtonVisible,
		containerScrollPos,
		scrollTFistNewMessageHandle
	}

	return (
		<MessagesContext.Provider value={ values }>
			{ children }
		</MessagesContext.Provider>
	)
}

export const useMessagesContext = () => {
	const context = useContext(MessagesContext);

	if (!context) {
		throw new Error("useMessagesContext must be used within a MessagesProvider")
	}

	return context
}