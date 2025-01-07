import { $axios } from "@/shared/api/axios-instance"
import { SandMessageRequest } from "@/feature/send-massage/model/type"
import { useMutation, useQueryClient } from "react-query"

type Params = {
	chat_id: number | null
	friend_id: number
}

export const useSendApi = ({ chat_id }: Params) => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: async ({ content, friend_id }: SandMessageRequest) => {
			return await $axios.post(`chats/${chat_id}/messages`, {
				content,
				friend_id,
			})
		},
	})
}
