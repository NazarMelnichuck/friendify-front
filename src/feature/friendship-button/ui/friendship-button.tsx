"use client";

import { FC, SetStateAction, useEffect, useState } from "react"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"
import { AcceptButton } from "@/feature/friendship-button/ui/components/accept-button"
import { FollowButton } from "@/feature/friendship-button/ui/components/follow-button"
import { FriendStatus } from "../../../../global"
import { useNotificationsStore } from "@/shared/stores"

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

	const setFriendRequestRelation = useNotificationsStore(state => state.friends.setFriendRequestRelation)
	const friendsRelationsData = useNotificationsStore(state => state.friends.friendRelationsData)
	const decrementFriendRequestCount = useNotificationsStore(state => state.friends.decrementFriendRequestCount)

	useEffect(() => {
		const relation = friendsRelationsData.find(item => item.user_id === id)
		if (relation) {
			setLocalStatus(relation)
		}
	}, [ friendsRelationsData ])

	useEffect(() => {
		setLocalStatus(friendStatus);
	}, [ friendStatus ]);

	const updateFriendStatus = (newFriendStatus: SetStateAction<FriendStatus>) => {
		const safeFriendStatus = newFriendStatus as FriendStatus;

		setLocalStatus(safeFriendStatus);

		setFriendRequestRelation({
			...safeFriendStatus,
			user_id: id,
		});

		if (!safeFriendStatus.is_sender) {
			if (
				safeFriendStatus.status === FriendStatusValue.NOT_FRIEND ||
				safeFriendStatus.status === FriendStatusValue.FRIEND
			) {
				decrementFriendRequestCount()
			}
		}

		onStatusChange?.(id, safeFriendStatus);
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