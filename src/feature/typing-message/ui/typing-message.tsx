import { FC } from "react"
import { useTypingMessageWs } from "@/feature/typing-message/api/use-typing-message-ws"
import { User } from "../../../../global"
import { useUserStore } from "@/shared"

type Props = {
	chatId: number | null
	friend: User
	classname?: string
}

export const TypingMessage: FC<Props> = ({ chatId, friend, classname }) => {
	const { user } = useUserStore()
	const { isTyping, userTyping } = useTypingMessageWs({ chatId })

	return userTyping !== user.id && userTyping === friend.id && isTyping &&
		<span className={ classname }>Typing...</span>
}
