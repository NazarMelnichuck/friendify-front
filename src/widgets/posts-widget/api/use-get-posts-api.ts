import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { GetPostsResponse } from "@/widgets/posts-widget/model/types"

export const useGetPostsApi = (page: number) => {
	return useQuery({
		queryKey: [ "posts", page ],
		queryFn: async () => {
			return $axios.get<GetPostsResponse>("posts?page=" + page)
		}
	})
};