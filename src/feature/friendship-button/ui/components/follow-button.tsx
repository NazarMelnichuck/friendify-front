import { FC, SetStateAction, useState } from "react"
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
	friendStatus: FriendStatus | null
	onChangeFriendStatus?: (friendStatus: SetStateAction<FriendStatus | null>) => void
}

export const FollowButton: FC<Props> = ({
	userId,
	friendStatus,
	onChangeFriendStatus
}) => {
	const [ localFriendStatus, setLocalFriendStatus ] = useState<FriendStatus | null>(friendStatus)

	let buttonVariant: ButtonVariant

	const { mutate: follow } = useFollowApi((updateStatus) => {
		setLocalFriendStatus(updateStatus);
		onChangeFriendStatus?.(updateStatus)
	});

	const { mutate: unFollow } = useUnfollowApi((updateStatus) => {
		setLocalFriendStatus(updateStatus);
		onChangeFriendStatus?.(updateStatus)
	});

	const { mutate: cancel } = useDismissFriendApi((updateStatus) => {
		setLocalFriendStatus(updateStatus);
		onChangeFriendStatus?.(updateStatus)
	});

	const onClick = () => {
		if (localFriendStatus?.status === FriendStatusValue.FRIEND) {
			unFollow(localFriendStatus.id)
		}

		if (localFriendStatus?.status === FriendStatusValue.PENDING) {
			cancel(localFriendStatus.id)
		}

		if (!localFriendStatus) {
			follow(userId)
		}
	}

	if (localFriendStatus?.status === FriendStatusValue.FRIEND) {
		buttonVariant = "destructive"
	} else if (localFriendStatus?.status === FriendStatusValue.PENDING) {
		buttonVariant = "outline"
	} else {
		buttonVariant = "default"
	}

	const getButtonIcon = (friendStatus: FriendStatus | null) => {
		if (!friendStatus) {
			return <UserPlus />
		}

		switch (friendStatus?.status) {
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
			{getButtonIcon(localFriendStatus)}
		</Button>
	)
}
