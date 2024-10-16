import { useQuery } from "react-query";
import { $axios } from "@/shared/api/axios-instance";
import { UsersListResponse } from "@/widgets/users-list/model/types";

export const useGetUsersApi = () => {
	return useQuery({
		queryKey: ["users-list"],
		queryFn: async () => {
			return await $axios.get<UsersListResponse>("api/users", {
				params: {
					populate: [
						"image"
					]
				},
			});
		},
	})
};