import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { GetMessagesRes } from "@/widgets/massages/model/types"
import { useUserStore } from "@/shared"

export const useGetReadMessagesApi = (username: string, page: number) => {
	const { user } = useUserStore()

	return useQuery<GetMessagesRes>({
		queryKey: [ "read_messages", username, page ],
		queryFn: async () => {
			return await $axios.get(`chats/${username}/messages/read`, {
				params: {
					page,
				},
			})
		},
		enabled: user?.id !== null,
		keepPreviousData: true,
	})
}
