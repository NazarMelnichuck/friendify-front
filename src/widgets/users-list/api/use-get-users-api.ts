import { useQuery } from "react-query";
import { $axios } from "@/shared/api/axios-instance";
import { UsersListResponse } from "@/widgets/users-list/model/types";

type getUsersApiReq = {
	page?: number | string | null;
}

export const useGetUsersApi = ({ page }: getUsersApiReq) => {
	return useQuery({
		queryKey: ["users-list", page],
		queryFn: async () => {
			return await $axios.get<UsersListResponse>("users", {
				params: {
					page: page || 1,
				},
			});
		},
	})
};