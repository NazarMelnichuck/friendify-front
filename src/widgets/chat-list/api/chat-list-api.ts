import { $axios } from "@/shared/api/axios-instance"
import { ChatListItemType } from "@/widgets/chat-list/api/types"
import { useQuery } from "react-query"
import { useNotificationsStore } from "@/shared/stores"

type GetChatsApi = {
	data: ChatListItemType[]
}

export const useChatApi = () => {
	const { chat } = useNotificationsStore()
	
	return useQuery<GetChatsApi>({
		queryKey: [ "chat-list" ],
		queryFn: async () => await $axios.get("/chats"),
		onSuccess: (data) => {
			const chatItems = data.data

			chatItems.forEach((chatItem) => {
				chat.setChatMessages({
					chatId: chatItem.id,
					count: chatItem.unread_messages_count,
				})
			})
		}
	})
}
