import { useMutation, useQueryClient } from "react-query"
import { $axios } from "@/shared/api/axios-instance"

export const useAcceptFriendApi = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationKey: "acceptFriend",
		mutationFn: async (id?: number) => {
			return $axios.put(`/friends/accept/${id}`)
		},
		onSuccess: async () => {
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: ["users-list"] }),
				queryClient.invalidateQueries({ queryKey: ["friends-list"] }),
				queryClient.invalidateQueries({ queryKey: ["friends-invites-list"] }),
				queryClient.invalidateQueries({ queryKey: ["friends-requests-list"] }),
			])
		},
	})
}
