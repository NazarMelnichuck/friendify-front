import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { GetMessagesRes } from "@/widgets/massages/model/types"
import { useNotificationsStore } from "@/shared/stores"

export const useGetUnreadMessagesApi = (username: string, page: number) => {
	const { chat } = useNotificationsStore()
	
	return useQuery<GetMessagesRes & {unread_messages_ids: number[]}>({
		queryKey: [ "unread_messages", username, page ],
		queryFn: async () => {
			return await $axios.get(`chats/${username}/messages/unread`, {
				params: {
					page,
				},
			})
		},
		onSuccess: (data) => {
			if (data.chat_id) {
				chat.setChatMessages({
					chatId: data.chat_id,
					count: data.unread_messages_ids.length,
					messageIds: data.unread_messages_ids,
				})
			}
		},
		keepPreviousData: true,
	})
}
