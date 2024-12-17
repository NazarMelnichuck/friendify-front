import { FC } from "react"
import { Button } from "@/shared"
import { useFollowApi } from "@/feature/follow-button/api/use-follow-api"
import { useUnfollowApi } from "@/feature/follow-button/api/use-unfollow-api"
import {
	friendStatus,
	FriendStatusValue,
} from "@/app/(app)/users/components/users-list/model/types"
import { CircleOff, UserPlus, UserX } from "lucide-react"
import { useDismissFriendApi } from "@/feature/follow-button/api/use-dismiss-friend-api"

type Props = {
	userId: number
	friendStatus: friendStatus | null
}

export const FollowButton: FC<Props> = ({ userId, friendStatus }) => {
	let buttonVariant: "default" | "destructive" | "outline"

	const { mutate: follow } = useFollowApi()
	const { mutate: unFollow } = useUnfollowApi()
	const { mutate: dismiss } = useDismissFriendApi()

	const onClick = () => {
		if (friendStatus?.status === FriendStatusValue.FRIEND) {
			unFollow(friendStatus.id)
		}

		if (friendStatus?.status === FriendStatusValue.PENDING) {
			dismiss(friendStatus.id)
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

	const getButtonIcon = (friendStatus: friendStatus | null) => {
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
			{getButtonIcon(friendStatus)}
		</Button>
	)
}
