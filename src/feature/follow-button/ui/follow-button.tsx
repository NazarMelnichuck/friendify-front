import {
	FC, useEffect, useState 
} from "react";
import { Button } from "@/shared";
import { useFollowApi } from "@/feature/follow-button/api/use-follow-api";
import { useUnfollowApi } from "@/feature/follow-button/api/use-unfollow-api";

type Props = {
	userId: number,
    isFollowed: boolean
};

export const FollowButton: FC<Props> = ({
	userId, isFollowed
}) => {
	const [isFollow, setIsFollow] = useState(isFollowed)

	const {
		mutate: follow,
		isSuccess: isFollowSuccess,
		isLoading: isFollowLoading
	} = useFollowApi();

	const {
		mutate: unFollow,
		isSuccess: isUnFollowSuccess,
		isLoading: isUnFollowLoading
	} = useUnfollowApi();

	useEffect(() => {
		if (isFollowSuccess) {
			setIsFollow(true)
		}
	}, [isFollowSuccess]);

	useEffect(() => {
		if (isUnFollowSuccess) {
			setIsFollow(false)
		}
	}, [isUnFollowSuccess]);

	const onClick = () => {
		if (isFollow) {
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
			{isFollow ? "Unfollow" : "Follow"}
		</Button>
	);
};