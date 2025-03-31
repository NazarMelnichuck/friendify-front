import { ChatSlice } from "@/shared/stores/notification-store/slices/chatSlice"
import { FriendsSlice } from "@/shared/stores/notification-store/slices/friendsSlice"

export type NotificationsStore = ChatSlice & FriendsSlice