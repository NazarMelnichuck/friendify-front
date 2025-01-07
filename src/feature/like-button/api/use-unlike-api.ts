import { useMutation } from "react-query"
import { $axios } from "@/shared/api/axios-instance"

type Params = {
	onSuccess?: () => void
}

export const useUnlikeApi = ({ onSuccess }: Params = {}) => {
	return useMutation({
		mutationFn: async (id: number) => {
			return $axios.delete(`posts/${id}/like`)
		},
		onSuccess: () => {
			onSuccess?.()
		}
	})
};