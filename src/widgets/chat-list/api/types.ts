import { User } from "../../../../global"

export type ChatListItemType = {
	id: number
	friend: User
	last_message: string | null
}
