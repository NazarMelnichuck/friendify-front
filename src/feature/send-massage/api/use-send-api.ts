import { $axios } from "@/shared/api/axios-instance"
import { SandMassageRequest } from "@/feature/send-massage/model/type"
import { useMutation, useQueryClient } from "react-query"

type Params = {
	chat_id: string
}

export const useSendApi = ({ chat_id }: Params) => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: async (content: SandMassageRequest) => {
			return await $axios.post(`chats/${chat_id}/messages`, content)
		},
	})
}
