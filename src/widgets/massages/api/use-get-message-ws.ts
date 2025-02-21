import { useEffect, useState } from "react"
import { useEcho } from "@/shared/lib/useEcho"
import { Message } from "@/widgets/massages/api/use-get-read-messages-api"

type Params = {
	chatId: number | null | undefined
}

type MessageResponse = {
	chat_id: number
	message: Message
}

export const useGetMessageWs = ({ chatId }: Params) => {
	const [ message, setMessage ] = useState<MessageResponse>()
	const echo = useEcho()

	useEffect(() => {
		if (echo && chatId) {
			echo.private(`chat.${chatId}`).listen("SentMessageEvent", (data: MessageResponse) => {
				setMessage(data)
			})
		}
	}, [ echo, chatId ])

	return message
}
