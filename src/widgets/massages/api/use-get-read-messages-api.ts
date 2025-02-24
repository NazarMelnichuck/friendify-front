import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { GetMessagesRes } from "@/widgets/massages/model/types"

export const useGetReadMessagesApi = (username: string, page: number) => {
	return useQuery<GetMessagesRes>({
		queryKey: [ "read_messages", username, page ],
		queryFn: async () => {
			return await $axios.get(`chats/${username}/messages/read`, {
				params: {
					page,
				},
			})
		},
		keepPreviousData: true,
	})
}
