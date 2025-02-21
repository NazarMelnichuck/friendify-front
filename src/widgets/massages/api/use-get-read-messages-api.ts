import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { Meta, User } from "../../../../global"

export type Message = {
	id: number
	user: User
	chat_id: number
	content: string
	read_status: "read" | "unread"
	is_read: boolean
	created_at: string
	updated_at: string
}

type GetMessagesRes = {
	data: Message[]
	friend: User
	chat_id: number | null
	meta: Meta
}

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
