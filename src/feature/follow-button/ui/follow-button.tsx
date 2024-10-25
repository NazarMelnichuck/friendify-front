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
			unFollow(userId)
		}

		if (friendStatus?.status === FriendStatusValue.NOT_FRIEND) {
			follow(userId)
		}
	}

	const getButtonText = (friendStatus: FriendStatusValue) => {
		switch (friendStatus) {
			case FriendStatusValue.FRIEND:
				return "Unfollow";
			case FriendStatusValue.NOT_FRIEND:
				return "Follow";
			case FriendStatusValue.PENDING:
				return "Cancel request";
			default:
				return null;
		}
	}

	return (
		friendStatus ? (
			<Button
				onClick={onClick}
				disabled={isFollowLoading || isUnFollowLoading}
			>
				{getButtonText(friendStatus.status)}
			</Button>
		) : (
			<Button >
				{getButtonText(FriendStatusValue.NOT_FRIEND)}
			</Button>
		)
	);
};