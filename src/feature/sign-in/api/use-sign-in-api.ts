import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { LoginForm, SignInResponse } from "@/feature/sign-in/model/types"
import { ErrorResponse } from "@/shared/api/types"
import { useRouter } from "next/navigation"
import { useAuth } from "@/shared/lib/providers/auth/auth-provider"

export const useSignInApi = () => {
	// const { setUser } = useUserStore()
	const { login } = useAuth()
	const { replace } = useRouter()

	return useMutation<SignInResponse, ErrorResponse, LoginForm>({
		mutationFn: async ({ email, password }: LoginForm) => {
			return await $axios.post("login", {
				email,
				password,
			})
		},
		onSuccess: (response) => {
			// setUser(response.user)
			login(response.token, response.user)
		},
	})
}
