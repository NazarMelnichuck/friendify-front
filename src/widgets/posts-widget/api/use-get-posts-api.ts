import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { GetPostsResponse } from "@/widgets/posts-widget/model/types"

export const useGetPostsApi = (page: number) => {
	return useQuery<GetPostsResponse>({
		queryKey: [ "posts", page ],
		queryFn: async () => {
			return $axios.get("posts?page=" + page, {
				withCredentials: true,
			})
		}
	})
};