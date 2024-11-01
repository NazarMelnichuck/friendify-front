import { FC } from "react"
import { Button } from "@/shared"
import { useFollowApi } from "@/feature/follow-button/api/use-follow-api"
import { useUnfollowApi } from "@/feature/follow-button/api/use-unfollow-api"
import {
	friendStatus,
	FriendStatusValue,
} from "@/widgets/users-list/model/types"
import { CircleOff, UserPlus, UserX } from "lucide-react"

type Props = {
	userId: number
	friendStatus: friendStatus | null
}

export const FollowButton: FC<Props> = ({ userId, friendStatus }) => {
	let buttonVariant: "default" | "destructive" | "outline"

	const { mutate: follow, isLoading: isFollowLoading } = useFollowApi()

	const { mutate: unFollow, isLoading: isUnFollowLoading } = useUnfollowApi()

	const onClick = () => {
		if (
			friendStatus?.status === FriendStatusValue.FRIEND ||
			friendStatus?.status === FriendStatusValue.PENDING
		) {
			unFollow(friendStatus.id)
		}

		if (!friendStatus) {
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

	const getButtonText = (friendStatus: friendStatus | null) => {
		if (!friendStatus) {
			return <UserPlus />
		}

		switch (friendStatus.status) {
			case FriendStatusValue.FRIEND:
				return <UserX />
			case FriendStatusValue.PENDING:
				return <CircleOff />
			default:
				return null
		}
	}

	return (
		<Button onClick={onClick} variant={buttonVariant}>
			{getButtonText(friendStatus)}
		</Button>
	)
}
