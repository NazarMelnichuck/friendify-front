import { useQuery } from "react-query";
import { $axios } from "@/shared/api/axios-instance";
import { messageDTO } from "@/widgets/massages/model/types";

type Params = {
	chat_id: string
};

export const useGetMessagesApi = (chat_id: string) => {
	return useQuery({
		queryKey: ["messages"],
		queryFn: async () => {
			try {
				return await $axios.get<messageDTO>(`messages/${chat_id}`);
			} catch (error) {
				console.error(error)
			}
		},
	})
};