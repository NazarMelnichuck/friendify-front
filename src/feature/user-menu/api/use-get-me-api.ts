import { useQuery } from "react-query";
import { $axios } from "@/shared/api/axios-instance";
import { User } from "../../../../global";

type MeResponse = {
	data: User
}

export const useGetMeApi = () => {
	return useQuery<MeResponse>({
		queryKey: "me",
		queryFn: async () => await $axios.get("/me")
	})
};