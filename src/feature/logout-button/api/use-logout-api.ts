import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { useAuth } from "@/app/providers/auth/auth-provider"

export const useLogoutApi = () => {
	const { logout } = useAuth()

	return useMutation<string,unknown>({
		mutationKey: "logout",
		mutationFn: async () => {
			return await $axios.post("logout")
		},
		onSuccess: () => {
			logout()
		}
	})
};