import { useMutation } from "react-query";
import { $axios } from "@/shared/api/axios-instance";
import { LoginForm } from "@/feature/sign-in/model/types";

export const useSignInApi = () => {
	return useMutation({
		mutationFn: async ({ email, password }: LoginForm) => {
			try {
				return await $axios.post("auth/login", {
					email,
					password
				});
			} catch (error) {
				console.error(error);
			}
		},
	})
};