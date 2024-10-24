import { FC } from "react";
import { Button } from "@/shared";
import { useFollowApi } from "@/feature/follow-button/api/use-follow-api";
import { useUnfollowApi } from "@/feature/follow-button/api/use-unfollow-api";
import { FriendStatus } from "@/widgets/users-list/model/types";

type Props = {
	userId: number,
	friendStatus: FriendStatus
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
		if (friendStatus === FriendStatus.FRIEND) {
			unFollow(userId)
		} else {
			follow(userId)
		}
	}

	const getButtonText = (friendStatus: FriendStatus) => {
		switch (friendStatus) {
			case FriendStatus.FRIEND:
				return "Unfollow";
			case FriendStatus.NOT_FRIEND:
				return "Follow";
			case FriendStatus.PENDING:
				return "Pending";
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