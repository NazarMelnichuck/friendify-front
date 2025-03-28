import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { GetMessagesRes } from "@/widgets/massages/model/types"
import { useNotificationsStore } from "@/shared/stores"
import { useUserStore } from "@/shared"

export const useGetUnreadMessagesApi = (username: string, page: number) => {
	const { chat } = useNotificationsStore()
	const { user } = useUserStore()
	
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
		enabled: user?.id !== null,
		keepPreviousData: true,
	})
}
