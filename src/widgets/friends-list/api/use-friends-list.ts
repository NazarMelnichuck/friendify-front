import { useQuery } from "react-query";
import { $axios } from "@/shared/api/axios-instance";
import { UsersListResponse } from "@/widgets/users-list/model/types";

export const useFriendsList = () => {
	return useQuery({
		queryKey: ["friends-list"],
		queryFn: async () => {
			return await $axios.get<UsersListResponse>("users", {
				params: {
					friend: true,
				},
			});
		}
	})
};