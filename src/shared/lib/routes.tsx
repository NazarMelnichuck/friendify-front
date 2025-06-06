import { BookUser, MessageCircle, Rss, Users } from "lucide-react"
import { ReactNode } from "react"
import { TranslationData } from "@/shared/lib/i18n"

type AsideKeys = keyof typeof TranslationData["Aside"];

type RouteItem = {
	href: string;
	icon: ReactNode;
	label: AsideKeys;
};

export const routes: Record<string, RouteItem> = {
	posts: {
		href: "/posts",
		label: "posts",
		icon: <Rss />
	},
	friends: {
		href: "/friends",
		label: "friends",
		icon: <BookUser />
	},
	users: {
		href: "/users",
		label: "users",
		icon: <Users />
	},
	messages: {
		href: "/messages",
		label: "messages",
		icon: <MessageCircle />
	},
}

