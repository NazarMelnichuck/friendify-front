import { create } from "zustand"
import { createChatSlice } from "@/shared/stores/notification-store/slices/chatSlice"
import { NotificationsStore } from "@/shared/stores/notification-store/types"
import { immer } from "zustand/middleware/immer";
import { createFriendsSlice } from "@/shared/stores/notification-store/slices/friendsSlice"

/**
 * Zustand stores for notifications state
 */
export const useNotificationsStore = create<NotificationsStore>()(
	immer((set, get, store) => ({
		...createChatSlice(set, get, store),
		...createFriendsSlice(set, get, store)
	}))
);