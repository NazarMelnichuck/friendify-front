import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { SignInResponse } from "@/feature/sign-in/model/types"
import { ErrorResponse } from "@/shared/api/types"
import { useAuth } from "@/app/providers/auth/auth-provider"
import { RecoverPasswordFormType } from "@/feature/reset-password-form/model/types"

export const useRecoverPasswordApi = () => {
	const { login } = useAuth()

	return useMutation<SignInResponse, ErrorResponse, RecoverPasswordFormType>({
		mutationFn: async (email) => {
			return await $axios.post("password/forgot", email)
		},
		onSuccess: async (response) => {
			login(response.token, response.user)
		},
	})
}
