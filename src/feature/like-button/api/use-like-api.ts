import { $axios } from "@/shared/api/axios-instance"
import { useMutation } from "react-query"

type Params = {
	onSuccess?: () => void
}

export const useLikeApi = ({ onSuccess }: Params = {}) => {
	return useMutation({
		mutationFn: async (id: number) => {
			return $axios.post(`posts/${id}/like`)
		},
		onSuccess: () => {
			onSuccess?.()
		}
	})
};