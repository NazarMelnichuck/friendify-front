"use client";

import { FC, SetStateAction, useEffect, useState } from "react"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"
import { AcceptButton } from "@/feature/friendship-button/ui/components/accept-button"
import { FollowButton } from "@/feature/friendship-button/ui/components/follow-button"
import { FriendStatus } from "../../../../global"
import { useGetFriendStatus } from "@/feature/friendship-button/api/use-get-friend-status"

type Props = {
	id: number
	friendStatus: FriendStatus | null | undefined
	onStatusChange?: (userId: number, newStatus: FriendStatus) => void
};

export const FriendshipButton: FC<Props> = ({
	id,
	friendStatus,
	onStatusChange
}) => {
	const [ localStatus, setLocalStatus ] = useState<FriendStatus | undefined>(friendStatus)

	const { data: statusFromApi } = useGetFriendStatus(id, friendStatus)

	useEffect(() => {
		if (friendStatus !== undefined) {
			setLocalStatus(friendStatus);
		}
	}, [ friendStatus ]);

	useEffect(() => {
		if (statusFromApi) {
			setLocalStatus(statusFromApi.friend_status)
		}
	}, [ statusFromApi ])

	const updateFriendStatus = (newFriendStatus: SetStateAction<FriendStatus | null>) => {
		setLocalStatus(newFriendStatus as FriendStatus)
		onStatusChange?.(id, newFriendStatus as FriendStatus)
	}
	
	if (localStatus?.status === FriendStatusValue.PENDING && !localStatus?.is_sender) {
		return (
			<AcceptButton
				friendStatus={ localStatus }
				onChangeFriendStatus={ updateFriendStatus }
			/>
		)
	} else if (localStatus !== undefined) {
		return (
			<FollowButton
				userId={ id }
				friendStatus={ localStatus }
				onChangeFriendStatus={ updateFriendStatus }
			/>
		)
	}

	return null
}