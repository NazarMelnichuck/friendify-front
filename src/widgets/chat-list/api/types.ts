import { User } from "../../../../global"
import { Message } from "@/widgets/massages/model/types"

export type ChatListItemType = {
	id: number
	friend: User
	last_message: Message,
	unread_messages_count: number
}
