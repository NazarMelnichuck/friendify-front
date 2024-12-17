import { Meta, User } from "../../../../../../../global"

export enum FriendStatusValue {
	FRIEND = "accepted",
	PENDING = "pending",
}

export type friendStatus = {
	id: number
	status: FriendStatusValue
	is_sender: boolean
}

export type UsersListResponse = {
	data: User[]
	meta: Meta
}
