"use client"

import React, { FC, useRef, useState } from "react"
import { Button, Textarea } from "@/shared"
import { useSendApi } from "@/feature/send-massage/api/use-send-api"
import { Send } from "lucide-react"
import { EmojiPicker } from "@/widgets/emoji-picker"
import { useTypingWs } from "@/feature/send-massage/api/use-typing-ws"

type Props = {
	chatId: number | null
	friendId: number
	onSubmit?: (value: string) => void
}

type formEventType = React.KeyboardEvent<HTMLTextAreaElement> & React.MouseEvent<HTMLButtonElement>

export const MessageInput: FC<Props> = ({ chatId, friendId, onSubmit }) => {
	const [ message, setMessage ] = useState("")
	const textareaRef = useRef<HTMLTextAreaElement>(null)

	const { mutate: sendMessage } = useSendApi({ chat_id: chatId, friend_id: friendId })
	const { typingWSHandle } = useTypingWs({ chatId })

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

	const handleTyping = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
		typingWSHandle()
		setMessage(e.target.value)
		handleInput()
	}

	const sentMessage = (e: formEventType) => {
		const validMessage = message.trim().length > 0

		if ((e.key === "Enter" || e.type === "click") && validMessage) {
			sendMessage({ content: message, friend_id: friendId })
			onSubmit?.(message)
			setMessage("")
		}
	}

	return (
		<form className="flex items-center bg-white pr-2">
			<Textarea
				placeholder="Type message"
				className="!rounded-none !border-none !shadow-none !bg-transparent focus:!outline-none placeholder:text-gray-400 resize-none"
				value={ message }
				onChange={ (e) => handleTyping(e) }
				onKeyDown={ sentMessage }
				ref={ textareaRef }
			/>
			<div className="flex gap-1 items-center">
				<EmojiPicker setEmoji={ (emoji) => emojiHandler(emoji) } />
				<Button
					className="p-2"
					variant="ghost"
					disabled={ !message }
					onClick={ sentMessage }
				>
					<Send />
				</Button>
			</div>
		</form>
	)
}
