import { useEffect, useState } from "react"
import { useEcho } from "@/shared/lib/useEcho"
import { MessageReadStatus } from "@/widgets/massages/model/types"
import { useUserStore } from "@/shared"

type Params = {
	chatId: number | null | undefined
}

type WsResponse = {
	message_id: number
	is_read: boolean
	read_status: MessageReadStatus
}

export const useMessageStatusWs = ({ chatId }: Params) => {
	const [ newMessageStatus, setNewMessageStatus ] = useState<WsResponse | null>(null)
	const { user } = useUserStore()
	const echo = useEcho()

	useEffect(() => {
		if (echo && chatId) {
			echo.private(`chat.${chatId}`).listen("UpdateMessageStatusEvent", (data: WsResponse) => {
				if (user.id === data.message_id) return
				setNewMessageStatus(data)
			})
		}
	}, [ echo, chatId ])

	return newMessageStatus
}
