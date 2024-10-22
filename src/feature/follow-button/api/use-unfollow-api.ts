import { useMutation, useQueryClient } from "react-query";
import { $axios } from "@/shared/api/axios-instance";

export const useUnfollowApi = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationKey: "unFollow",
		mutationFn: async (userId: number) => {
			return $axios.delete(`/friends/${userId}`);
		},
		onSuccess: async () => {
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: ["friends-list"] }),
				queryClient.invalidateQueries({ queryKey: ["users-list"] })
			]);
		},
	})
};