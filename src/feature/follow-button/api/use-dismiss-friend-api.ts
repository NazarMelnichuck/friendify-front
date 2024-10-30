import { useMutation, useQueryClient } from "react-query"
import { $axios } from "@/shared/api/axios-instance"

export const useDismissFriendApi = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationKey: "dismissFriend",
		mutationFn: async (id?: number) => {
			return $axios.delete(`/friends/dismiss/${id}`)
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
