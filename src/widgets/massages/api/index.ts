import { $axios } from "@/shared/api/axios-instance";
import { messageDTO } from "@/widgets/massages/model/types";


export const massagesApi = {
	getChatList: () => $axios.get<messageDTO>("/messages")
}