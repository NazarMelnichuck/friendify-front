import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { User } from "../../../../global"

type Params = {
	chat_id: string
}

export type MassageItem = {
	id: number
	user: User
	chat_id: number
	content: string
	is_owner: boolean
	created_at: string
	updated_at: string
}

type GetMessagesRes = {
	data: MassageItem[]
}

export const useGetMessagesApi = (chat_id: string) => {
	return useQuery({
		queryKey: ["messages"],
		queryFn: async () => {
			try {
				return await $axios.get<GetMessagesRes>(
					`chats/${chat_id}/messages`,
				)
			} catch (error) {
				console.error(error)
			}
		},
	})
}
