import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ApiHookParam, FriendResponse, FriendStatusValue } from "@/feature/friendship-button/model/type"

export const useUnfollowApi = (setState: ApiHookParam) => {
	return useMutation({
		mutationKey: "unFollow",
		mutationFn: async (id: number) => {
			setState(null)
			return $axios.delete<FriendResponse>(`/friends/${id}`)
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
