import { useQuery } from "react-query";
import { $axios } from "@/shared/api/axios-instance";
import { User } from "../../../../global";

type MeResponse = {
	data: User
}

export const useGetMeApi = () => {
	return useQuery({
		queryKey: "me",
		queryFn: async () => {
			try {
				const response = await $axios.get<MeResponse>("/me");
				return response.data
			} catch (error) {
				console.error("An error occurred:", error);
			}
		}
	})
};