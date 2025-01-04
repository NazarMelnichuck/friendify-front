import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ApiHookParam, FriendStatusValue } from "@/feature/friendship-button/model/type"

export const useDismissFriendApi = (setState: ApiHookParam) => {
	return useMutation({
		mutationKey: "dismissFriend",
		mutationFn: async (id?: number) => {
			setState({
				id: null,
				status: FriendStatusValue.NOT_FRIEND,
				is_sender: false,
			})
			return $axios.delete(`/friends/dismiss/${id}`)
		},
		onError: (error, variables) => {
			console.error("Unfollow error: ", error)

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
