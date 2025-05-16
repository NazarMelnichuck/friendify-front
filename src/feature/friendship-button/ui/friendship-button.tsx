"use client";

import { FC, SetStateAction, useEffect, useState } from "react"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"
import { AcceptButton } from "@/feature/friendship-button/ui/components/accept-button"
import { FollowButton } from "@/feature/friendship-button/ui/components/follow-button"
import { FriendStatus } from "../../../../global"

type Props = {
	id: number
	friendStatus: FriendStatus | null
	onStatusChange?: (userId: number, newStatus: FriendStatus) => void
};

export const FriendshipButton: FC<Props> = ({
	id,
	friendStatus,
	onStatusChange,
}) => {
	const [ localStatus, setLocalStatus ] = useState<FriendStatus | null>(friendStatus)

	useEffect(() => {
		setLocalStatus(friendStatus);
	}, [ friendStatus ]);

	const updateFriendStatus = (newFriendStatus: SetStateAction<FriendStatus>) => {
		setLocalStatus(newFriendStatus as FriendStatus)
		onStatusChange?.(id, newFriendStatus as FriendStatus)
	}

	if (!localStatus) return null
	
	if (localStatus?.status === FriendStatusValue.PENDING && !localStatus?.is_sender) {
		return (
			<AcceptButton
				userId={ id }
				friendStatus={ localStatus }
				onChangeFriendStatus={ updateFriendStatus }
			/>
		)
	} else {
		return (
			<FollowButton
				userId={ id }
				friendStatus={ localStatus }
				onChangeFriendStatus={ updateFriendStatus }
			/>
		)
	}
}