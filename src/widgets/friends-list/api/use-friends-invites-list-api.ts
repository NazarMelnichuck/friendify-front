import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { FriendsListResponse } from "@/widgets/friends-list/model/types"

export const useFriendsInvitesListApi = () => {
	return useQuery({
		queryKey: ["friends-invites-list"],
		queryFn: async () => {
			return await $axios.get<FriendsListResponse>("friends/invites")
		},
	})
}
