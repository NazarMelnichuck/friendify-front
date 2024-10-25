"use client";

import { FC } from "react";
import { UserItem } from "@/entities/user-item";
import { useFriendsList } from "@/widgets/friends-list/api/use-friends-list";
import { AcceptButton } from "@/feature/follow-button";

export const FriendsList: FC = ({}) => {
	const {
		data: friendsListData,
	} = useFriendsList()

	return (<>
		<div>friends list</div>
		{
			friendsListData?.data.data.map((user) => (
				<UserItem
					key={user.id}
					data={user}
					color="lighter"
					followButton={
						<AcceptButton
							userId={user.id}
							friendStatus={user.friend_status}
						/>
					}
				/>
			))
		}
	</>)
};