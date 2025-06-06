import { useEcho } from "@/shared/lib/useEcho"
import { useEffect } from "react"
import { useOnlineUsersStore } from "@/shared/stores/use-online-users-store"

type Params = {
	isAuth: boolean
}

export const useGetOnlineUsersWs = ({ isAuth }: Params ) => {
	const echo = useEcho()
	const { setUser, deleteUser } = useOnlineUsersStore()

	useEffect(() => {
		if (echo && isAuth) {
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
	}, [ echo, isAuth ])
}
