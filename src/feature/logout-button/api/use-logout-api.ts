import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { useRouter } from "next/navigation"

export const useLogoutApi = () => {
	const { push } = useRouter()
	return useMutation<string,unknown>({
		mutationKey: "logout",
		mutationFn: async () => {
			return await $axios.post("logout")
		},
		onSuccess: () => {
			push("/sign-in")
		}
	})
};