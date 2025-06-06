import { FriendStatus } from "../../../../global"
import React from "react"

export type FriendResponse = {
	friend_status: FriendStatus
	message: string
}

export enum FriendStatusValue {
	FRIEND = "accepted",
	PENDING = "pending",
	NOT_FRIEND = "not_friend"
}

export type ApiHookParam = React.Dispatch<React.SetStateAction<FriendStatus>>;
