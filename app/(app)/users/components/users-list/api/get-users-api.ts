import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { UsersListResponse } from "../model/types"

export type getUsersApiReq = {
	page?: number | string | null
	q?: string | null
}

export const useGetUsersApi = ({ page, q }: getUsersApiReq) => {
	return useQuery<UsersListResponse>({
		queryKey: [ "users-list", page, q ],
		queryFn: async () => {
			return await $axios.get("users", {
				params: {
					page: q ? 1 : page,
					q: q || null,
				},
			})
		},
	})
}
