import { BookUser, MessageCircle, Rss, Users } from "lucide-react"

export const routes = {
	posts: {
		href: "/posts",
		label: "Posts",
		icon: <Rss />
	},
	friends: {
		href: "/friends",
		label: "Friends",
		icon: <BookUser />
	},
	users: {
		href: "/users",
		label: "Users",
		icon: <Users />
	},
	messages: {
		href: "/messages",
		label: "Messages",
		icon: <MessageCircle />
	},
}

