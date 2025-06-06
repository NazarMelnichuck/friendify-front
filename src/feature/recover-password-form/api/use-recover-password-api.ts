import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ErrorResponse } from "@/shared/api/types"
import { RecoverPasswordFormType, RecoverPasswordResponse } from "@/feature/recover-password-form/model/types"

export const useRecoverPasswordApi = () => {
	return useMutation<RecoverPasswordResponse, ErrorResponse, RecoverPasswordFormType>({
		mutationFn: async (FormData) => {
			return await $axios.post("register", FormData )
		},
		onSuccess: (response) => {
			if (response?.token) {
				localStorage.setItem("token", response.token)
			}
		},
	})
}
