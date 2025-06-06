import { Metadata } from "next"
import { FriendsList } from "./components/friends-list"

export const metadata: Metadata = {
	title: "Friendify | Friends",
}

export default function Friends() {
	return (
		<FriendsList />
	);
};