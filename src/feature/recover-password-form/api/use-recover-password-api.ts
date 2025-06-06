import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ErrorResponse } from "@/shared/api/types"
import { RecoverPasswordFormType, RecoverPasswordResponse } from "@/feature/recover-password-form/model/types"

export const useRecoverPasswordApi = (token: string, email: string) => {
	console.log(token)
	return useMutation<RecoverPasswordResponse, ErrorResponse, RecoverPasswordFormType>({
		mutationFn: async (data) => {
			return await $axios.post("password/reset", {
				...data,
				token,
				email
			})
		},
	})
}
