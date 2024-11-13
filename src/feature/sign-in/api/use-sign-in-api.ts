import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { LoginForm, SignInResponse } from "@/feature/sign-in/model/types"

export const useSignInApi = () => {
	return useMutation({
		mutationFn: async ({ email, password }: LoginForm) => {
			return await $axios.post<SignInResponse>("login", {
				email,
				password,
			})
		},
		onSuccess: (response) => {
			if (response?.data.token) {
				localStorage.setItem("token", response.data.token)
			}
		},
	})
}
