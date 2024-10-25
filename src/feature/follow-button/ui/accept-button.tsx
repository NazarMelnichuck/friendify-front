import { FC } from "react";
import { Button } from "@/shared";
import { useFollowApi } from "@/feature/follow-button/api/use-follow-api";
import { useUnfollowApi } from "@/feature/follow-button/api/use-unfollow-api";
import { friendStatus } from "@/widgets/users-list/model/types";
import { Check, X } from "lucide-react";

type Props = {
	userId: number,
	friendStatus: friendStatus | null
};

export const AcceptButton: FC<Props> = ({
	userId, friendStatus
}) => {

	return (
		<div className="flex gap-2">
			<button >
				<X />
			</button>
			<button >
				<Check />
			</button>
		</div>

	);
};