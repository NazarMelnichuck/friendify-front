import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ApiHookParam, FriendResponse, FriendStatusValue } from "@/feature/friendship-button/model/type"

export const useAcceptFriendApi = (setState: ApiHookParam) => {
	return useMutation<FriendResponse,unknown, { friend_request_id: number, user_id: number }>({
		mutationKey: "acceptFriend",
		mutationFn: async ({ friend_request_id, user_id }) => {
			setState({
				id: friend_request_id,
				status: FriendStatusValue.FRIEND,
				is_sender: false,
			})
			return $axios.put(`/friends/accept/${friend_request_id}`, {
				user_id: user_id,
			})
		},
		// onSuccess: (data) => {
		// 	setState({
		// 		id: data.friend_status.id,
		// 		is_sender: data.friend_status.is_sender,
		// 		status: data.friend_status.status,
		// 	})
		// },
		onError: (error, variables) => {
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
