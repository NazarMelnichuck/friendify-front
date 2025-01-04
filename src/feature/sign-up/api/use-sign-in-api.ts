import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { ErrorResponse } from "@/shared/api/types"
import { SignUpFormType, SignUpResponse } from "@/feature/sign-up/model/types"

export const useSignUpApi = () => {
	return useMutation<SignUpResponse, ErrorResponse, SignUpFormType>({
		mutationFn: async (FormData) => {
			return await $axios.post("register", FormData )
		},
		// onSuccess: (response) => {
		// 	if (response?.token) {
		// 		localStorage.setItem("token", response.token)
		// 	}
		// },
	})
}
