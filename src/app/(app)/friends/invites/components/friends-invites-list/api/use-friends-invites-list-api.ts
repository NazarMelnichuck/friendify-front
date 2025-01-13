import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { FriendsListResponse } from "@/app/(app)/friends/components/friends-list/model/types"

type FriendsInvitesListReq = {
	page?: number | string
	q?: string | null
}

export const useFriendsInvitesListApi = ({ page, q, }: FriendsInvitesListReq) => {
	return useQuery<FriendsListResponse>({
		queryKey: [ "friends-invites-list",  page, q ],
		queryFn: async () => {
			return await $axios.get("friends/invites", {
				params: {
					page: q ? 1 : page,
					q,
				},
			})
		},
	})
}
