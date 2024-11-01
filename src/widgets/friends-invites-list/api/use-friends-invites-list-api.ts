import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { FriendsListResponse } from "@/widgets/friends-list/model/types"

type FriendsInvitesListReq = {
	page?: number | string
	q?: string
}

export const useFriendsInvitesListApi = ({
	page,
	q,
}: FriendsInvitesListReq) => {
	return useQuery({
		queryKey: ["friends-invites-list", page, q],
		queryFn: async () => {
			return await $axios.get<FriendsListResponse>("friends/invites", {
				params: {
					page,
					q,
				},
			})
		},
	})
}
