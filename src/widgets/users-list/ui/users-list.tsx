"use client";

import { FC } from "react";
import { useGetUsersApi } from "@/widgets/users-list/api/use-get-users-api";
import { Item } from "@/entities/user-item/ui/item";
import { FollowButton } from "@/feature/follow-button";

type Props = {};

export const UsersList: FC<Props> = ({}) => {
	const {
		data: usersData
	} = useGetUsersApi();

	return (
		<div className="flex flex-col gap-4 h-full overflow-y-auto">
			{usersData?.data.data.map((user) => (
				<Item
					data={user}
					color="darker"
					key={user.id}
					followButton={
						<FollowButton
							userId={user.id}
							friendStatus={user.friend_status}
						/>
					}
				/>
			))}
		</div>
	);
};