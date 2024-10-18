import { FC } from "react";
import { Button } from "@/shared";
import { useFollowApi } from "@/feature/follow-button/api/use-follow-api";
import { useUnfollowApi } from "@/feature/follow-button/api/use-unfollow-api";

type Props = {
	userId: number,
	isFriend: boolean
};

export const FollowButton: FC<Props> = ({
	userId, isFriend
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
		if (isFriend) {
			unFollow(userId)
		} else {
			follow(userId)
		}
	}

	return (
		<Button
			onClick={onClick}
			disabled={isFollowLoading || isUnFollowLoading}
		>
			{isFriend ? "Unfollow" : "Follow"}
		</Button>
	);
};