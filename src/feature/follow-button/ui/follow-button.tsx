import { FC } from "react";
import { Button } from "@/shared";
import { useFollowApi } from "@/feature/follow-button/api/use-follow-api";
import { useUnfollowApi } from "@/feature/follow-button/api/use-unfollow-api";
import { friendStatus, FriendStatusValue } from "@/widgets/users-list/model/types";

type Props = {
	userId: number,
	friendStatus: friendStatus | null
};

export const FollowButton: FC<Props> = ({
	userId, friendStatus
}) => {
	const {
		mutate: follow,
		isLoading: isFollowLoading
	} = useFollowApi();

	const {
		mutate: unFollow,
		isLoading: isUnFollowLoading
	} = useUnfollowApi();

	const onClick = () => {
		if (friendStatus?.status === FriendStatusValue.FRIEND || friendStatus?.status === FriendStatusValue.PENDING) {
			unFollow(friendStatus.id)
		}

		if (!friendStatus) {
			follow(userId)
		}
	}

	const getButtonText = (friendStatus: friendStatus | null) => {
		if (!friendStatus) {
			return "Follow";
		}

		switch (friendStatus.status) {
			case FriendStatusValue.FRIEND:
				return "Unfollow";
			case FriendStatusValue.PENDING:
				return "Cancel request";
			default:
				return null;
		}
	}

	return (
		<Button
			onClick={onClick}
			disabled={isFollowLoading || isUnFollowLoading}
		>
			{getButtonText(friendStatus)}
		</Button>
	);
};