import { ImmerStateCreator } from "@/shared"
import { NotificationsStore } from "@/shared/stores/notification-store/types"

export type ChatItem = {
	id: number;
	total: number;
};

type Chat = {
	total: number;
	chatItems: ChatItem[];
	newMessage: (chatId: number) => void;
}

export type ChatSlice = {
	chat: Chat
};

export const createChatSlice: ImmerStateCreator<NotificationsStore> = (set) => ({
	chat: {
		total: 0,
		chatItems: [],
		newMessage: (chatId: number) =>
			set((state) => {
				state.chat.total += 1;

				const index = state.chat.chatItems.findIndex((item: ChatItem) => item.id === chatId);

				if (index === -1) {
					state.chat.chatItems.push({ id: chatId, total: 1 });
				} else {
					state.chat.chatItems[index].total += 1;
				}
			}),
	}
});
