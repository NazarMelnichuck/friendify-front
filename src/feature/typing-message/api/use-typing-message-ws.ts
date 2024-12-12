import { useEffect, useRef, useState } from "react"
import { useEcho } from "@/shared/lib/useEcho"
import { User } from "../../../../global"

type Params = {
	chatId: number | null
	friend: User
}

export const useTypingMessageWs = ({ chatId, friend }: Params) => {
	const [isTyping, setIsTyping] = useState(false)

	const Echo = useEcho()
	const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null)

	useEffect(() => {
		if (Echo) {
			const channel = Echo.private(`chat.${chatId}`)

			channel.listenForWhisper("typing", (e: { id: number }) => {
				console.log(e)
				setIsTyping(true)

				// Очистка попереднього таймера перед створенням нового
				if (typingTimeoutRef.current) {
					clearTimeout(typingTimeoutRef.current)
				}

				// Встановлення новий таймер
				typingTimeoutRef.current = setTimeout(() => {
					setIsTyping(false)
					typingTimeoutRef.current = null
				}, 1000)
			})

			// Повертаємо функцію очищення
			return () => {
				channel.stopListeningForWhisper("typing")
				if (typingTimeoutRef.current) {
					clearTimeout(typingTimeoutRef.current)
				}
			}
		}
	}, [Echo, chatId])

	return { isTyping }
}
