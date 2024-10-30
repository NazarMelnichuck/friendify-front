import { useMutation, useQueryClient } from "react-query"
import { $axios } from "@/shared/api/axios-instance"

export const useFollowApi = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationKey: "follow",
		mutationFn: async (userId: number) => {
			return $axios.post("/friends", {
				friend_id: userId,
			})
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
