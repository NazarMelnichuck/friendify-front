import { $axios } from "@/shared/api/axios-instance"
import { ChatListItemType } from "@/widgets/chat-list/api/types"
import { useQuery } from "react-query"

type GetChatsApi = {
	data: ChatListItemType[]
}

export const useChatApi = () => {
	return useQuery<GetChatsApi>({
		queryKey: [ "chat-list" ],
		queryFn: async () => await $axios.get("/chats"),
	})
}
