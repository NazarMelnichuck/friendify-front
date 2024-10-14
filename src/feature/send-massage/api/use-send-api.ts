import { $axios } from "@/shared/api/axios-instance";
import { SandMassageRequest } from "@/feature/send-massage/model/type";
import { useMutation, useQueryClient } from "react-query";

type Params = {
	chat_id: string;
}

export const useSendApi = ({ chat_id }: Params) => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: async (message: SandMassageRequest) => {
			try {
				const { data: chat } = await $axios.get(`/messages/${chat_id}`);

				const newMessage = {
					id: chat.messages.length + 1,
					text: message.message,
					isSelf: true,
				};

				const updatedMessages = [...chat.messages, newMessage];

				const updatedChat = {
					...chat,
					messages: updatedMessages,
				};

				return await $axios.put(`/messages/${chat_id}`, updatedChat);
			} catch (error) {
				console.error(error);
			}
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["messages"] })
		},
	});
};