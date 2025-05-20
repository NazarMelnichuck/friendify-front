import { useMutation, useQueryClient } from "react-query"
import { $axios } from "@/shared/api/axios-instance"

type Params = {};

export const useDeletePostApi = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationKey: "deletePostApi",
		mutationFn: async (postId: number) => $axios.delete(`posts/${postId}`),
		onSuccess: () => {
			queryClient.invalidateQueries("posts")
		}
	})
};