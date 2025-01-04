import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { LoginForm, SignInResponse } from "@/feature/sign-in/model/types"
import { ErrorResponse } from "@/shared/api/types"

export const useSignInApi = () => {
	return useMutation<SignInResponse, ErrorResponse, LoginForm>({
		mutationFn: async ({ email, password }: LoginForm) => {
			return await $axios.post("login", {
				email,
				password,
			})
		},
		// onSuccess: (response) => {
		// 	if (response?.token) {
		// 		localStorage.setItem("token", response.token)
		// 	}
		// },
	})
}
