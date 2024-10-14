import { useMutation } from "react-query";
import { $axios } from "@/shared/api/axios-instance";

export const useFollowApi = () => {
	return useMutation({
		mutationKey: "follow",
		mutationFn: async () => {
			return $axios.post("/follow");
		},
	})
};