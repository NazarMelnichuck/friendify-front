import { useEcho } from "@/shared/lib/useEcho"
import { useEffect } from "react"
import { useOnlineUsersStore } from "@/shared/store/use-online-users-store"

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
					console.log("here",usersIds)
					setUser(usersIds)
				})
				.joining((usersId: number) => {
					console.log("joining",usersId)
					setUser(usersId)
				})
				.leaving((usersId: number) => {
					deleteUser(usersId)
				})
		}
	}, [ echo, isAuth ])
}
