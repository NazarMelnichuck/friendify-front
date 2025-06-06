import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { useAuth } from "@/app/providers/auth/auth-provider"
import { useRouter } from "@/shared/lib/i18n"

export const useLogoutApi = () => {
	const { logout } = useAuth()
	const { replace } = useRouter()

	return useMutation<string,unknown>({
		mutationKey: "logout",
		mutationFn: async () => {
			return await $axios.post("logout")
		},
		onSuccess: () => {
			logout()
			replace("/sign-in");
		}
	})
};