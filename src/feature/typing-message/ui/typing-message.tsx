import { FC } from "react"
import { useTypingMessageWs } from "@/feature/typing-message/api/use-typing-message-ws"
import { User } from "../../../../global"
import { useUserStore } from "@/shared"

type Props = {
	chatId: number | null
	friend: User
}

export const TypingMessage: FC<Props> = ({ chatId, friend }) => {
	const { id } = useUserStore()
	const { isTyping } = useTypingMessageWs({ chatId, friend })

	return friend.id !== id && isTyping && <div>Typing...</div>
}
