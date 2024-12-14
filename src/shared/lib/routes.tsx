import { BookUser, MessageCircle, Users } from "lucide-react"

export const routes = [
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
