import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { UsersListResponse } from "@/app/(app)/users/components/users-list/model/types"

export type getUsersApiReq = {
	page?: number | string | null
	q?: string | null
}

export const useGetUsersApi = ({ page, q }: getUsersApiReq) => {
	return useQuery({
		queryKey: [ "users-list", page, q ],
		queryFn: async () => {
			return await $axios.get<UsersListResponse>("users", {
				params: {
					page: page,
					q: q || null,
				},
			})
		},
	})
}
