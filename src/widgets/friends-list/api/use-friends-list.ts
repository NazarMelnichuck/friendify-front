import { useQuery } from "react-query";
import { $axios } from "@/shared/api/axios-instance";
import { FriendsListResponse } from "@/widgets/friends-list/model/types";

export const useFriendsList = () => {
	return useQuery({
		queryKey: ["friends-list"],
		queryFn: async () => {
			return await $axios.get<FriendsListResponse>("friends", {
				params: {
					populate: [
						"image"
					]
				},
			});
		}
	})
};