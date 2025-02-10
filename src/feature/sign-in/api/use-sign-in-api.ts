import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { LoginForm, SignInResponse } from "@/feature/sign-in/model/types"
import { ErrorResponse } from "@/shared/api/types"
import { useAuth } from "@/shared/lib/providers/auth/auth-provider"

export const useSignInApi = () => {
	const { login } = useAuth()

	return useMutation<SignInResponse, ErrorResponse, LoginForm>({
		mutationFn: async ({ email, password }: LoginForm) => {
			return await $axios.post("login", {
				email,
				password,
			})
		},
		onSuccess: (response) => {
			login(response.token, response.user)
		},
	})
}
