import { FC } from "react"
import { useTypingMessageWs } from "@/feature/typing-message/api/use-typing-message-ws"
import { User } from "../../../../global"
import { useUserStore } from "@/shared"
import { useTranslations } from "next-intl"

type Props = {
	chatId: number | null
	friend: User
	classname?: string
}

export const TypingMessage: FC<Props> = ({ chatId, friend, classname }) => {
	const { user } = useUserStore()
	const { isTyping, userTyping } = useTypingMessageWs({ chatId })

	const t = useTranslations("Messages")

	return userTyping !== user.id && userTyping === friend.id && isTyping &&
		<span className={ classname }>{ t("typing") }</span>
}
