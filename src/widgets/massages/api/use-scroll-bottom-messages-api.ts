import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ErrorResponse } from "@/shared/api/types"

type updateMessageStatusRequest = {
	chatId: number
}

export const useScrollBottomMessagesApi = () => {
	return useMutation<string, ErrorResponse, updateMessageStatusRequest>({
		mutationFn: async ({ chatId }) => {
			return await $axios.post(`chats/${chatId}/messages/scroll-bottom`)
		},
	})
}
