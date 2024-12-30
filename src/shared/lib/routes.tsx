import { BookUser, House, MessageCircle, Users } from "lucide-react"

export const routes = [
	{
		href: "/",
		label: "Main",
		icon: <House />
	},
	{
		href: "/friends",
		label: "Friends",
		icon: <BookUser />
	},
	{
		href: "/users",
		label: "Users",
		icon: <Users />
	},
	{
		href: "/messages",
		label: "Messages",
		icon: <MessageCircle />
	},
]
