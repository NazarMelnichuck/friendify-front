import { Meta, User } from "../../../../global"

export type Message = {
	id: number
	user: User
	chat_id: number
	content: string
	read_status: MessageReadStatus
	is_owner: boolean
	is_read: boolean
	created_at: string
	updated_at: string
}

export type GetMessagesRes = {
	data: Message[]
	friend: User
	chat_id: number | null
	allow_chat: boolean
	meta: Meta
}

export enum MessageReadStatus {
	READ = "read",
	UNREAD = "unread"
}