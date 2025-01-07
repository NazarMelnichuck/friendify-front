import { User } from "../../../../global"
import { Message } from "@/widgets/massages/api/use-get-messages-api"

export type ChatListItemType = {
	id: number
	friend: User
	last_message: Message
}
