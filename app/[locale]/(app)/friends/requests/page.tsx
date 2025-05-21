import { Metadata } from "next"
import { FriendsRequestsList } from "./components/friends-requests-list"

export const metadata: Metadata = {
	title: "Friendify | Friends Requests",
}

export default function FriendsRequestsPage() {
	return (
		<FriendsRequestsList />
	)
};