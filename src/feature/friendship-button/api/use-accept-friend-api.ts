import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ApiHookParam, FriendStatusValue } from "@/feature/friendship-button/model/type"

export const useAcceptFriendApi = (setState: ApiHookParam) => {
	return useMutation({
		mutationKey: "acceptFriend",
		mutationFn: async (id: number) => {
			setState({
				id: id,
				status: FriendStatusValue.FRIEND,
				is_sender: false,
			})
			return $axios.put(`/friends/accept/${id}`)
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
