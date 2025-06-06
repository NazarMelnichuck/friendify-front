import { FriendsInvitesList } from "./components/friends-invites-list"
import { Metadata } from "next"

export const metadata: Metadata = {
	title: "Friendify | Friends Invites",
}

export default function FriendsInvitesPage() {
	return (
		<FriendsInvitesList />
	)
}
