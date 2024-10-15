import { useMutation } from "react-query";
import { $axios } from "@/shared/api/axios-instance";

export const useFollowApi = () => {
	return useMutation({
		mutationKey: "follow",
		mutationFn: async (userId: number) => {
			return $axios.post(`/follow/${userId}`);
		},
	})
};