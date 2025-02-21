import { ImmerStateCreator } from "@/shared"
import { NotificationsStore } from "@/shared/stores/notification-store/types"

export type ChatItem = {
	id: number;
	total: number;
	messageIds: number[];
};

type Chat = {
	total: number;
	chatItems: ChatItem[];
	newChatMessage: (chatId: number, newMessageId: number) => void;
	decrementNewMessage: (chatId: number) => void;
}

export type ChatSlice = {
	chat: Chat
};

export const createChatSlice: ImmerStateCreator<NotificationsStore> = (set, get) => ({
	chat: {
		total: 0,
		chatItems: [],
		newChatMessage: (chatId: number, newMessageId: number) =>
			set((state) => {
				const existingChat = state.chat.chatItems.find((item) => item.id === chatId);

				if (!existingChat) {
					state.chat.total += 1;
					state.chat.chatItems = [
						...state.chat.chatItems,
						{
							id: chatId,
							total: 1,
							messageIds: [ newMessageId ],
						},
					];
				} else {
					existingChat.total += 1;
					existingChat.messageIds = [ ...existingChat.messageIds, newMessageId ];
				}
			}),
		decrementNewMessage: (messageId: number) =>
			set((state) => {
				const chatItem = state.chat.chatItems.find((item) =>
					item.messageIds.includes(messageId)
				);

				if (chatItem) {
					chatItem.messageIds = chatItem.messageIds.filter((id) => id !== messageId);

					if (chatItem.total > 0) {
						chatItem.total -= 1;
					}

					if (chatItem.total === 0) {
						state.chat.chatItems = state.chat.chatItems.filter((item) => item.id !== chatItem.id);
						state.chat.total -= 1;
					}
				}
			}),
	}
});
