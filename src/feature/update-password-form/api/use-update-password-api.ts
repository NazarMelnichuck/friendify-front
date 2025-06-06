import { useMutation, useQueryClient } from "react-query"
import { ErrorResponse } from "@/shared/api/types"
import { $axios } from "@/shared/api/axios-instance"
import { useRouter } from "next/navigation"
import { UpdatePasswordFormType } from "@/feature/update-password-form/model/types"

export const useUpdatePasswordApi = () => {
	const { push } = useRouter()
	const queryClient = useQueryClient()

	return useMutation<unknown, ErrorResponse, UpdatePasswordFormType>({
		mutationFn: async (data) => {
			return $axios.post("profile/update-password", data)
		},
		onSuccess: async () => {
			push("/profile")
			await queryClient.invalidateQueries()
		}
	})
};