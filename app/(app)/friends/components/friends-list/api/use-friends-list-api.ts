import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { FriendsListResponse } from "../model/types"

type FriendsListApiReq = {
	page?: number | string | null
	q?: string | null
}

export const useFriendsListApi = ({ page, q }: FriendsListApiReq) => {
	return useQuery<FriendsListResponse>({
		queryKey: [ "friends-list", page, q ],
		queryFn: async () => { 
			return await $axios.get("friends", {
				params: {
					page: page || 1,
					q: q,
				},
			})
		},
	})
}
