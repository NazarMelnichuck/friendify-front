import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { FriendsListResponse } from "@/widgets/friends-list/model/types"

type FriendsListApiReq = {
	page?: number | string | null
}

export const useFriendsListApi = ({ page }: FriendsListApiReq) => {
	return useQuery({
		queryKey: ["friends-list", page],
		queryFn: async () => {
			return await $axios.get<FriendsListResponse>("friends", {
				params: {
					page: page || 1,
				},
			})
		},
	})
}
