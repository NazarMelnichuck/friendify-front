import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ApiHookParam, FriendResponse, FriendStatusValue } from "@/feature/friendship-button/model/type"

export const useDismissFriendApi = (setState: ApiHookParam) => {
	return useMutation<FriendResponse,unknown, { friend_request_id: number, user_id: number }>({
		mutationKey: "dismissFriend",
		mutationFn: async ({ friend_request_id, user_id }) => {
			setState({
				id: null,
				status: FriendStatusValue.NOT_FRIEND,
				is_sender: false,
			})
			return $axios.delete(`/friends/dismiss/${friend_request_id}`, {
				params: {
					user_id: user_id
				}
			})
		},
		onSuccess: () => {
			setState({
				id: null,
				is_sender: null,
				status: FriendStatusValue.NOT_FRIEND,
			})
		},
		onError: (_, variables) => {
			if (variables) {
				setState({
					id: variables.friend_request_id,
					status: FriendStatusValue.PENDING,
					is_sender: true,
				})
			}
		},
	})
}
