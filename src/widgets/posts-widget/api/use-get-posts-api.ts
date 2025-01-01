import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { GetPostsResponse } from "@/widgets/posts-widget/model/types"

export const useGetPostsApi = () => {
	return useQuery({
		queryKey: "posts",
		queryFn: async () => {
			return $axios.get<GetPostsResponse>("posts")
		}
	})
};