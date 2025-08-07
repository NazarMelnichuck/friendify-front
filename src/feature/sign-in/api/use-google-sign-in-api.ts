import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { GoogleCallbackReq, SignInResponse } from "@/feature/sign-in/model/types"
import { ErrorResponse } from "@/shared/api/types"
import { useAuth } from "@/app/providers/auth/auth-provider"

export const useGoogleSignInApi = () => {
	const { login } = useAuth()

	return useMutation<SignInResponse, ErrorResponse, GoogleCallbackReq>({
		mutationFn: async ({ code }) => {
			return await $axios.post("auth/google/callback", {
				code: code
			})
		},
		onSuccess: async (response) => {
			login(response.token, response.user)
		},
	})
}
