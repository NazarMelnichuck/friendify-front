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
 * Zustand stores for notifications state
 * @returns {NotificationsStore} Notifications stores
 */
export const useNotificationsStore = create<NotificationsStore>()(() => ({
	chat: {
		total: 0,
		messages: []
	}
}));