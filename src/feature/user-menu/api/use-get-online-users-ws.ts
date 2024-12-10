import { useEcho } from "@/shared/lib/useEcho"
import { useEffect } from "react"
import { useOnlineUsersStore } from "@/shared/store/use-online-users-store"

export const useGetOnlineUsersWs = () => {
	const echo = useEcho()
	const { setUser, deleteUser } = useOnlineUsersStore()

	useEffect(() => {
		if (echo) {
			echo.join("online")
				.here((usersIds: number[]) => {
					console.log("here", usersIds)
					setUser(usersIds)
				})
				.joining((usersId: number) => {
					console.log("joining", usersId)
					setUser(usersId)
				})
				.leaving((usersId: number) => {
					console.log("leaving", usersId)
					deleteUser(usersId)
				})
				.listen("UserOnlineEvent", (data: number) => {
					console.log("listen", data)
				})
		}
	}, [echo])
}
