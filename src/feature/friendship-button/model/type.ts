import { FriendStatus } from "../../../../global"
import React from "react"

type FriendRequest = {
	id: number
	created_at: string
	receiver_id: number
	sender_id: number
	updated_at: string
}

export type FriendResponse = {
	friend_request: FriendRequest
	message: string
}

export enum FriendStatusValue {
	FRIEND = "accepted",
	PENDING = "pending",
	NOT_FRIEND = "not_friend"
}

export type ApiHookParam = React.Dispatch<React.SetStateAction<FriendStatus>>;
