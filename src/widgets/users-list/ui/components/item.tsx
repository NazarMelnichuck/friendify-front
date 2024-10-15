import { FC } from "react";
import { User } from "@/widgets/users-list/model/types";
import { Button } from "@/shared";
import { FollowButton } from "@/feature/follow-button";

type Props = {
    data: User
};

export const Item: FC<Props> = ({
	data: {
		id,
		name,
		photos,
		followed,
		status,
		uniqueUrlName
	}
}) => {
	return (
		<div className="flex items-center gap-4 bg-blue-900/50 p-3 rounded-md transition-all duration-200">
			<img
				className="size-12"
				src={photos.small || "https://cdn-icons-png.flaticon.com/512/6596/6596121.png"}
				alt={name}
			/>
			<div className="flex flex-col mr-auto">
				<span className="text-[20px] font-bold">
					{name}
				</span>
				<span>
					{status}
				</span>
			</div>
			<FollowButton
				userId={id}
				isFollowed={followed}
			/>
		</div>
	);
};