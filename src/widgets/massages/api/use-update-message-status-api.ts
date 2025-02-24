import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ErrorResponse } from "@/shared/api/types"

type updateMessageStatusRequest = {
	username: string
	messageId: number
}

export const useUpdateMessageStatusApi = () => {
	return useMutation<string, ErrorResponse, updateMessageStatusRequest>({
		mutationFn: async ({ username, messageId }) => {
			return await $axios.put(`chats/${username}/messages/status`, {
				message_id: messageId,
			})
		},
	})
}
