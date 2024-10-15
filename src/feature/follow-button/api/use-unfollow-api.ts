import { useMutation } from "react-query";
import { $axios } from "@/shared/api/axios-instance";

export const useUnfollowApi = () => {
	return useMutation({
		mutationKey: "unFollow",
		mutationFn: async (userId: number) => {
			return $axios.delete(`/follow/${userId}`);
		},
	})
};