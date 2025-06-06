import { useMutation, useQueryClient } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ErrorResponse } from "@/shared/api/types"

type updateMessageStatusRequest = {
	chatId: number
}

export const useScrollBottomMessagesApi = () => {
	const queryClient = useQueryClient()

	return useMutation<string, ErrorResponse, updateMessageStatusRequest>({
		mutationFn: async ({ chatId }) => {
			return await $axios.post(`chats/${chatId}/messages/scroll-bottom`)
		},
		onSuccess: async () => {
			// await queryClient.invalidateQueries("read_messages")
		}
	})
}
