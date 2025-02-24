import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { GetMessagesRes } from "@/widgets/massages/model/types"

export const useGetUnreadMessagesApi = (username: string, page: number) => {
	return useQuery<GetMessagesRes>({
		queryKey: [ "unread_messages", username, page ],
		queryFn: async () => {
			return await $axios.get(`chats/${username}/messages/unread`, {
				params: {
					page,
				},
			})
		},
		keepPreviousData: true,
	})
}
