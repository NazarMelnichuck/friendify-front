import { $axios } from "@/shared/api/axios-instance"
import { useQuery } from "react-query"
import { FriendStatus } from "../../../../global"

export const useGetFriendStatus = (userId: number, friendStatus: FriendStatus | undefined) => {
	const token = localStorage.getItem("token")

	return useQuery<{ friend_status: FriendStatus }>({
		queryKey: [ "friendStatus", userId ],
		queryFn: async () => {
			return $axios.get(`friends/status/${userId}`)
		},
		enabled: friendStatus === undefined && !!token,
	})
}
