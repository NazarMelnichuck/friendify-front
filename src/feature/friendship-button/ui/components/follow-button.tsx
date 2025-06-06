"use client"

import { FC, SetStateAction } from "react"
import { Button } from "@/shared"
import { useFollowApi } from "@/feature/friendship-button/api/use-follow-api"
import { useUnfollowApi } from "@/feature/friendship-button/api/use-unfollow-api"
import { CircleOff, UserPlus, UserX } from "lucide-react"
import { useDismissFriendApi } from "@/feature/friendship-button/api/use-dismiss-friend-api"
import { FriendStatus } from "../../../../../global"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"

type ButtonVariant = "default" | "destructive" | "outline"

type Props = {
	userId: number
	friendStatus: FriendStatus
	onChangeFriendStatus?: (friendStatus: SetStateAction<FriendStatus>) => void
}

export const FollowButton: FC<Props> = ({
	userId,
	friendStatus,
	onChangeFriendStatus
}) => {
	let buttonVariant: ButtonVariant

	const { mutate: follow } = useFollowApi((updateStatus) => {
		onChangeFriendStatus?.(updateStatus)
	});

	const { mutate: unFollow } = useUnfollowApi((updateStatus) => {
		onChangeFriendStatus?.(updateStatus)
	});

	const { mutate: cancel } = useDismissFriendApi((updateStatus) => {
		onChangeFriendStatus?.(updateStatus)
	});

	const onClick = () => {
		if (friendStatus?.status === FriendStatusValue.FRIEND) {
			unFollow(friendStatus.id as number)
		}

		if (friendStatus?.status === FriendStatusValue.PENDING) {
			cancel({
				friend_request_id: friendStatus.id as number,
				user_id: userId,
			})
		}

		if (friendStatus?.status === FriendStatusValue.NOT_FRIEND) {
			follow(userId)
		}
	}

	if (friendStatus?.status === FriendStatusValue.FRIEND) {
		buttonVariant = "destructive"
	} else if (friendStatus?.status === FriendStatusValue.PENDING) {
		buttonVariant = "outline"
	} else {
		buttonVariant = "default"
	}

	const getButtonIcon = (friendStatus: FriendStatus | null) => {
		switch (friendStatus?.status) {
			case FriendStatusValue.NOT_FRIEND:
				return <UserPlus />
			case FriendStatusValue.FRIEND:
				return <UserX />
			case FriendStatusValue.PENDING:
				return <CircleOff />
			default:
				return null
		}
	}

	return (
		<Button
			onClick={ onClick }
			variant={ buttonVariant }
		>
			{ getButtonIcon(friendStatus) }
		</Button>
	)
}
