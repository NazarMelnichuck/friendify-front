import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ApiHookParam, FriendResponse, FriendStatusValue } from "@/feature/friendship-button/model/type"

export const useAcceptFriendApi = (setState: ApiHookParam) => {
	return useMutation<FriendResponse,unknown,number>({
		mutationKey: "acceptFriend",
		mutationFn: async (id: number) => {
			setState({
				id: id,
				status: FriendStatusValue.FRIEND,
				is_sender: false,
			})
			return $axios.put(`/friends/accept/${id}`)
		},
		onSuccess: (data) => {
			setState({
				id: data.friend_status.id,
				is_sender: null,
				status: FriendStatusValue.FRIEND,
			})
		},
		onError: (error, variables) => {
			console.error("Accept error: ", error)

			if (variables) {
				setState({
					id: variables,
					status: FriendStatusValue.PENDING,
					is_sender: true,
				})
			}
		},
	})
}
