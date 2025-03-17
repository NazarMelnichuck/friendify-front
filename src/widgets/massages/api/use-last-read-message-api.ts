import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ErrorResponse } from "@/shared/api/types"

type updateMessageStatusRequest = {
	username: string
}

export const useLastReadMessageApi = () => {
	return useMutation<string, ErrorResponse, updateMessageStatusRequest>({
		mutationFn: async ({ username }) => {
			return await $axios.put(`chats/${username}/messages/last-read`)
		},
	})
}
