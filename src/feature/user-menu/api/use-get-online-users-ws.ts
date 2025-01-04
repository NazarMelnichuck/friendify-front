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
					setUser(usersIds)
				})
				.joining((usersId: number) => {
					setUser(usersId)
				})
				.leaving((usersId: number) => {
					deleteUser(usersId)
				})
		}
	}, [ echo ])
}
