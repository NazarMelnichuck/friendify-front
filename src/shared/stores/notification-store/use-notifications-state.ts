import { create } from "zustand"
import {  createChatSlice } from "@/shared/stores/notification-store/slices/chatSlice"
import { NotificationsStore } from "@/shared/stores/notification-store/types"
import { immer } from "zustand/middleware/immer";

/**
 * Zustand stores for notifications state
 */
export const useNotificationsStore = create<NotificationsStore>()(
	immer((set, get, api) => ({
		...createChatSlice(set, get, api),
	}))
);