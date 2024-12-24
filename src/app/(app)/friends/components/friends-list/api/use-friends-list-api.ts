import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { FriendsListResponse } from "@/app/(app)/friends/components/friends-list/model/types"

type FriendsListApiReq = {
	page?: number | string | null
	q?: string | null
}

export const useFriendsListApi = ({ page, q }: FriendsListApiReq) => {
	return useQuery({
		queryKey: [ "friends-list", page, q ],
		queryFn: async () => { 
			return await $axios.get<FriendsListResponse>("friends", {
				params: {
					page: page || 1,
					q: q,
				},
			})
		},
	})
}
