import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ApiHookParam, FriendResponse, FriendStatusValue } from "@/feature/friendship-button/model/type"

export const useFollowApi = (setState: ApiHookParam) => {
	return useMutation({
		mutationKey: "follow",
		mutationFn: async (userId: number) => {
			setState({
				id: Date.now(),
				is_sender: true,
				status: FriendStatusValue.PENDING,
			});

			return $axios.post<FriendResponse>("/friends", {
				friend_id: userId,
			})
		},
		onSuccess: (data) => {
			setState({
				id: data.data.friend_request.id,
				is_sender: true,
				status: FriendStatusValue.PENDING,
			})
		},
		onError: () => {
			setState(null);
		},
	})
}
