import { useQuery } from "react-query";
import { $axios } from "@/shared/api/axios-instance";
import { UserFull } from "@/entities/profile-user-info/model/types"

type MeResponse = {
	data: UserFull
	notifications: {
		chats: number
		friend_requests: number
	}
	token: string
}

export const useGetMeApi = () => {
	return useQuery<MeResponse>({
		queryKey: "me",
		queryFn: async () => await $axios.get("/me"),
		refetchOnWindowFocus: false,
	})
};