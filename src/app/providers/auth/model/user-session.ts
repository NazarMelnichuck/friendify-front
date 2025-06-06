import Cookies from "js-cookie"

export const userSession = {
	get: () => Cookies.get("token"),
	set: (token: string) => Cookies.set("token", token, { expires: 30 }),
	remove: () => Cookies.remove("token")
}