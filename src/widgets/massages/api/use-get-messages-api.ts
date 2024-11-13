import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { User } from "../../../../global"

type Params = {
	chat_id: string
}

export type Massage = {
	id: number
	user: User
	chat_id: number
	content: string
	// is_owner: boolean
	created_at: string
	updated_at: string
}

type GetMessagesRes = {
	data: Massage[]
}

export const useGetMessagesApi = (chat_id: string) => {
	return useQuery({
		queryKey: ["messages", chat_id],
		queryFn: async () => {
			return await $axios.get<GetMessagesRes>(`chats/${chat_id}/messages`)
		},
	})
}
