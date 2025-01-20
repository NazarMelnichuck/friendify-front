import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ApiHookParam, FriendResponse, FriendStatusValue } from "@/feature/friendship-button/model/type"

export const useFollowApi = (setState: ApiHookParam) => {
	return useMutation<FriendResponse, unknown, number>({
		mutationKey: "follow",
		mutationFn: async (userId: number) => {
			setState({
				id: Date.now(),
				is_sender: true,
				status: FriendStatusValue.PENDING,
			});

			return $axios.post("/friends", {
				friend_id: userId,
			})
		},
		onSuccess: (data) => {
			setState({
				id: data.friend_status.id,
				is_sender: data.friend_status.is_sender,
				status: FriendStatusValue.PENDING,
			})
		},
		onError: () => {
			setState({
				id: null,
				is_sender: null,
				status: FriendStatusValue.NOT_FRIEND,
			});
		},
	})
}
