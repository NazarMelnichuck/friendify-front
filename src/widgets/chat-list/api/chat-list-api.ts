import { $axios } from "@/shared/api/axios-instance";
import { ChatListItemType } from "@/widgets/chat-list/api/types";

export const chatListApi = {
	getChatList: () => $axios.get<ChatListItemType[]>("/chats.json"),
}