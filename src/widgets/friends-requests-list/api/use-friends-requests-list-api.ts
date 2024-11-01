import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { FriendsListResponse } from "@/widgets/friends-list/model/types"

type FriendsRequestsListReq = {
	page?: number | string
	q?: string
}

export const useFriendsRequestsListApi = ({
	page,
	q,
}: FriendsRequestsListReq) => {
	return useQuery({
		queryKey: ["friends-requests-list", page, q],
		queryFn: async () => {
			return await $axios.get<FriendsListResponse>("friends/requests", {
				params: {
					page,
					q,
				},
			})
		},
	})
}
