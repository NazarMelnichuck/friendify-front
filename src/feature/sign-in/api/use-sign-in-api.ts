import { useMutation } from "react-query";
import { $axios } from "@/shared/api/axios-instance";
import { LoginForm, SignInResponse } from "@/feature/sign-in/model/types";

export const useSignInApi = () => {
	return useMutation({
		mutationFn: async ({ email, password }: LoginForm) => {
			return await $axios.post<SignInResponse>("api/auth/local", {
				identifier: email,
				password,
			});
		},
		onSuccess: (response) => {
			if (response?.data.jwt) localStorage.setItem("token", response.data.jwt);
		}
	})
};