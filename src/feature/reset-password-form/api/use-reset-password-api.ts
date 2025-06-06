import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { SignInResponse } from "@/feature/sign-in/model/types"
import { ErrorResponse } from "@/shared/api/types"
import { ResetPasswordFormType } from "@/feature/reset-password-form/model/types"

export const useResetPasswordApi = () => {
	return useMutation<SignInResponse, ErrorResponse, ResetPasswordFormType>({
		mutationFn: async (email) => {
			return await $axios.post("password/forgot", email)
		},
	})
}
