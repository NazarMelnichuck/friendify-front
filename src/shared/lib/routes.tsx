import { BookUser, MessageCircle, Rss, Users } from "lucide-react"

export const routes = [
	{
		href: "/posts",
		label: "Posts",
		icon: <Rss />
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
