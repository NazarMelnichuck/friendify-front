import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ApiHookParam, FriendResponse, FriendStatusValue } from "@/feature/friendship-button/model/type"

export const useDismissFriendApi = (setState: ApiHookParam) => {
	return useMutation<FriendResponse,unknown,number>({
		mutationKey: "dismissFriend",
		mutationFn: async (id?: number) => {
			setState({
				id: null,
				status: FriendStatusValue.NOT_FRIEND,
				is_sender: false,
			})
			return $axios.delete(`/friends/dismiss/${id}`)
		},
		onSuccess: () => {
			setState({
				id: null,
				is_sender: null,
				status: FriendStatusValue.NOT_FRIEND,
			})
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
