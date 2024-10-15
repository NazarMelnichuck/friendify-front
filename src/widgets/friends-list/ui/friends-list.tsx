"use client";

import { FC } from "react";
import { UserItem } from "@/entities/user-item";
import { useFriendsList } from "@/widgets/friends-list/api/use-friends-list";

export const FriendsList: FC = ({}) => {
	const { data } = useFriendsList()
	
	return data?.data.items.map((user) => (
		<UserItem
			key={user.id}
			data={user}
			color="lighter"
		/>
	));
};