import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ErrorResponse } from "@/shared/api/types"

type updateMessageStatusRequest = {
	username: string
	messageIds: number[]
}

export const useUpdateMessageStatusApi = () => {
	return useMutation<string, ErrorResponse, updateMessageStatusRequest>({
		mutationFn: async ({ username, messageIds }) => {
			return await $axios.put(`chats/${username}/messages/status`, {
				message_ids: messageIds,
			})
		},
	})
}
