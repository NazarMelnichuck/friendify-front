import React, { FC } from "react"
import { ProfileUserInfo } from "@/entities/profile-user-info"
import { UserFull } from "@/entities/profile-user-info/model/types"
import { FriendshipButton } from "@/feature/friendship-button"

type Props = {
	user: UserFull
	className?: string;
};

export const ProfileHeader: FC<Props> = ({ user, className }) => {
	return (
		<div className={ className }>
			<ProfileUserInfo data={ user } />
			<FriendshipButton
				id={ user.id }
				friendStatus={ user.friend_status }
			/>
		</div>
	)
}