import { useMutation, useQueryClient } from "react-query"
import { $axios } from "@/shared/api/axios-instance"

export const useCreatePostApi = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (formData: FormData) => {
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