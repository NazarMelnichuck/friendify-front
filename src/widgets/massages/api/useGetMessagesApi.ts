import { useQuery } from "react-query";
import { $axios } from "@/shared/api/axios-instance";
import { messageDTO } from "@/widgets/massages/model/types";
import { io } from "socket.io-client";



type Params = {
	chat_id: string
};

export const useGetMessagesApi = (chat_id: string) => {
	// const ws = new WebSocket("wss://social-network.samuraijs.com/handlers/ChatHandler.ashx");
	//
	// ws.onopen = () => {
	// 	console.log("Connected to WebSocket server");
	// };
	//
	// ws.onmessage = (event) => {
	// 	console.log("Message from server: ", event.data);
	// };

	// return useQuery({
	// 	queryKey: ["messages"],
	// 	queryFn: async () => {
	// 		try {
	// 			return await $axios.get<messageDTO>(`messages/${chat_id}`);
	// 		} catch (error) {
	// 			console.error(error)
	// 		}
	// 	},
	// })
};