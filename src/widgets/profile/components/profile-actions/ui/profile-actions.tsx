"use client";

import React, { FC, useState } from "react"
import { FriendshipButton } from "@/feature/friendship-button"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"
import { NavLink } from "@/shared"
import { Send } from "lucide-react"
import { FriendStatus } from "../../../../../../global"

type Props = {
	id: number
	username: string
	friendStatus: FriendStatus | null
};

export const ProfileActions: FC<Props> = ({ id, username, friendStatus }) => {
	const [ status, setStatus ] = useState(friendStatus?.status)
	
	return (
		<>
			<FriendshipButton
				id={ id }
				friendStatus={ friendStatus }
				onStatusChange={ (_, newStatus) => setStatus(newStatus.status) }
			/>
			{
				status === FriendStatusValue.FRIEND && (
					<NavLink
						variant="filled"
						href={ `/messages/${username}` }
					>
						Send message <Send />
					</NavLink>
				)
			}
		</>
	)
}