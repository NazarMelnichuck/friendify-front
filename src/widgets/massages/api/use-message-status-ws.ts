import { useEffect } from "react"
import { useEcho } from "@/shared/lib/useEcho"
import { MessageReadStatus } from "@/widgets/massages/model/types"

type Params = {
	chatId: number | null | undefined
}

type WsResponse = {
	message_id: number
	is_read: boolean
	read_status: MessageReadStatus
}

export const useMessageStatusWs = ({ chatId }: Params) => {
	const echo = useEcho()

	useEffect(() => {
		if (echo && chatId) {
			echo.private(`chat.${chatId}`).listen("UpdateMessageStatusEvent", (data: WsResponse) => {
				console.log(data)
			})
		}
	}, [ echo, chatId ])
}
