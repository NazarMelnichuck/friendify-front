import { useMutation, useQueryClient } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ErrorResponse } from "@/shared/api/types"
import { Post } from "@/widgets/posts-widget/model/types"

export const useCreatePostApi = () => {
	const queryClient = useQueryClient();

	return useMutation<Post, ErrorResponse, FormData>({
		mutationFn: async (formData) => {
			return $axios.post("/post", formData, {
				headers: {
					"Content-Type": "multipart/form-data"
				},
			})
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries("posts");
		}
	})
};