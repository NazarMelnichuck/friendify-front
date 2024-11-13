import { useEffect, useState } from "react"
import { useEcho } from "@/shared/lib/useEcho"
import { Massage } from "@/widgets/massages/api/use-get-messages-api"

type Params = {
	chatId: string
}

type MessageResponse = {
	chat_id: number
	message: Massage
}

export const useGetMessageWs = ({ chatId }: Params) => {
	const [message, setMessage] = useState<MessageResponse>()
	const echo = useEcho()

	useEffect(() => {
		if (echo) {
			echo.private(`chat.${chatId}`).listen(
				"SentMessageEvent",
				(data: MessageResponse) => {
					setMessage(data)
				},
			)
		}
	}, [echo])

	return message
}
