"use client"

import React, { FC, useEffect, useRef, useState } from "react"
import { Button, Textarea } from "@/shared"
import { useSendApi } from "@/feature/send-massage/api/use-send-api"
import { Send } from "lucide-react"
import { EmojiPicker } from "@/widgets/emoji-picker"

type Props = {
	chatId: number | null
	friendId: number
}

type formEventType = React.KeyboardEvent<HTMLTextAreaElement> & React.MouseEvent<HTMLButtonElement>

export const MessageInput: FC<Props> = ({ chatId, friendId }) => {
	const [message, setMessage] = useState("")
	const textareaRef = useRef<HTMLTextAreaElement>(null)

	const { mutate: sendMessage } = useSendApi({ chat_id: chatId, friend_id: friendId })

	const handleInput = () => {
		if (textareaRef.current) {
			textareaRef.current.style.height = "auto"

			if (textareaRef.current.scrollHeight < 150) {
				textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
			} else {
				textareaRef.current.style.height = "150px"
				textareaRef.current.style.overflowY = "auto"
			}

			if (textareaRef.current.value === "") {
				textareaRef.current.style.height = "auto"
				textareaRef.current.style.overflowY = "hidden"
			}
		}
	}

	const emojiHandler = (emoji: string) => {
		setMessage((prev) => prev + emoji)
	}

	useEffect(() => {
		handleInput()
	}, [message])

	const sentMessage = (e: formEventType) => {
		if (e.key === "Enter" || e.type === "click") {
			e.preventDefault()
			sendMessage({ content: message, friend_id: friendId })
			setMessage("")
		}
	}

	return (
		<form className="flex items-center bg-white pr-2">
			<Textarea
				placeholder="Type message"
				className="rounded-none placeholder:text-gray-400 resize-none"
				value={message}
				onChange={(e) => setMessage(e.target.value)}
				onKeyDown={sentMessage}
				ref={textareaRef}
			/>
			<div className="flex gap-1 items-center">
				<EmojiPicker setEmoji={(emoji) => emojiHandler(emoji)} />
				<Button className="p-2" variant="ghost" onClick={sentMessage}>
					<Send />
				</Button>
			</div>
		</form>
	)
}
