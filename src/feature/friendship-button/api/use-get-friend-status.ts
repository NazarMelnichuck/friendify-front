import { $axios } from "@/shared/api/axios-instance"
import { useQuery } from "react-query"
import { FriendStatus } from "../../../../global"

export const useGetFriendStatus = (userId: number, friendStatus: FriendStatus | undefined) => {
	return useQuery<{ friend_status: FriendStatus }>({
		queryKey: [ "friendStatus", userId ],
		queryFn: () => {
			return $axios.get(`friends/status/${userId}`)
		},
		enabled: friendStatus === undefined,
	})
}
