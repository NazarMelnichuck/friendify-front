import { ImmerSliceCreator } from "@/shared"
import { NotificationsStore } from "@/shared/stores/notification-store/types"

export type ChatItem = {
	id: number;
	total: number;
	messageIds: number[];
};

type Chat = {
	unreadChats: number;
	chatItems: ChatItem[];
	setUnreadChats: (total: number) => void;
	setNewChatMessage: (chatId: number, newMessageId: number) => void;
	setChatMessages: ( params: {chatId: number, count: number, messageIds?: number[]}) => void;
	decrementNewMessage: (chatId: number, messageId: number[]) => void;
	removeChat: (chatId: number) => void;
	fixUnreadCount: (chatId: number, correctMessageIds: number[] ) => void;
}

export type ChatSlice = {
	chat: Chat
};

export const createChatSlice: ImmerSliceCreator<NotificationsStore, ChatSlice> = (set) => ({
	chat: {
		unreadChats: 0,
		chatItems: [],
		setUnreadChats: (total: number) => set((state) => {
			state.chat.unreadChats = total;
		}),
		setChatMessages: ({ chatId, count, messageIds }) => set((state) => {
			state.chat.chatItems = [
				...state.chat.chatItems,
				{
					id: chatId,
					total: count,
					messageIds: messageIds ?? [],
				},
			];
		}),
		setNewChatMessage: (chatId: number, newMessageId: number) =>
			set((state) => {
				const notificationChatItem = state.chat.chatItems.find((item) => item.id === chatId);

				if (!notificationChatItem) {
					state.chat.unreadChats += 1;
					state.chat.chatItems = [
						...state.chat.chatItems,
						{
							id: chatId,
							total: 1,
							messageIds: [ newMessageId ],
						},
					];
				} else {
					notificationChatItem.total += 1;
					notificationChatItem.messageIds = [ ...notificationChatItem.messageIds, newMessageId ];
				}
			}),
		decrementNewMessage: (chatId: number, messageIds: number[]) =>
			set((state) => {
				const chatItem = state.chat.chatItems.find((chat) => chat.id === chatId);

				if (chatItem) {
					chatItem.messageIds = chatItem.messageIds.filter(
						(id) => !messageIds.includes(id)
					);

					if (chatItem.total > 0) {
						chatItem.total -= 1;
					}

					if (chatItem.total === 0) {
						state.chat.chatItems = state.chat.chatItems.filter((item) => item.id !== chatItem.id);
						state.chat.unreadChats -= 1;
					}
				}
			}),
		removeChat: (chatId: number) => set((state) => {
			state.chat.chatItems = state.chat.chatItems.filter((item) => item.id !== chatId);
			state.chat.unreadChats -= 1;
		}),
		fixUnreadCount: (chatId: number, correctMessageIds: number[]) => set((state) => {
			const chatItem = state.chat.chatItems.find((chat) => chat.id === chatId);

			if (!chatItem) return;

			chatItem.messageIds.filter(id => {
				if (!correctMessageIds.includes(id)) {
					chatItem.total -= 1;
				}
			});
		})
	}
});
