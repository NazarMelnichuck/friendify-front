import { ChatSlice } from "@/shared/stores/notification-store/slices/chatSlice"
import { FriendsSlice } from "@/shared/stores/notification-store/slices/friendsSlice"
import { FriendStatus } from "../../../../global"

export type NotificationsStore = ChatSlice & FriendsSlice

export type FriendStatusWithUser = FriendStatus & {
	user_id: number
}