import { useMutation, useQueryClient } from "react-query"
import { Post } from "@/widgets/posts-widget/model/types"
import { ErrorResponse } from "@/shared/api/types"
import { $axios } from "@/shared/api/axios-instance"
import { useRouter } from "next/navigation"

export const useUpdateProfileApi = () => {
	const { push } = useRouter()
	const queryClient = useQueryClient()

	return useMutation<Post, ErrorResponse, FormData>({
		mutationFn: async (formData) => {
			return $axios.post("profile/edit", formData, {
				headers: {
					"Content-Type": "multipart/form-data"
				},
			})
		},
		onSuccess: async () => {
			push("/profile")
			await queryClient.invalidateQueries()
		}
	})
};