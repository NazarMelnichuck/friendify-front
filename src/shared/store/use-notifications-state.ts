import { create } from "zustand"

type NotificationsStore = {
	chat: {
		total: number
		messages: {
			id: number
			total: string
		}[]
	}
}

/**
 * Zustand store for notifications state
 * @returns {NotificationsStore} Notifications store
 */
export const useNotificationsStore = create<NotificationsStore>()(() => ({
	chat: {
		total: 0,
		messages: []
	}
}));