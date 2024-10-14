import { FC } from "react";
import { Button } from "@/shared";

type Props = {
    followed: boolean
};

export const FollowButton: FC<Props> = ({ followed }) => {
	return (
		<Button>{followed ? "Followed" : "Unfollowed"}</Button>
	);
};