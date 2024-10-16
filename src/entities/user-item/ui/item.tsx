import { FC } from "react";
import { User } from "@/widgets/users-list/model/types";
import { Button, StrapiImage } from "@/shared";
import { FollowButton } from "@/feature/follow-button";
import { cn } from "@/shared/lib/utils";
import Link from "next/link";

type Props = {
    data: User
	color?: "darker" | "lighter"
};

export const Item: FC<Props> = ({
	data: {
		id,
		username,
		image,
		userStatus,
	},
	color = "lighter"
}) => {
	return (
		<div
			className={cn("flex items-center gap-4 p-3 rounded-md transition-all duration-200", {
				"bg-blue-900/90": color === "darker",
				"bg-blue-300/40": color === "lighter",
			})}
		>
			<StrapiImage
				className="size-12"
				src={image.url || "https://cdn-icons-png.flaticon.com/512/6596/6596121.png"}
				alt={username}
			/>
			<div className="flex flex-col mr-auto">
				<span className="text-[20px] font-bold">
					{username}
				</span>
				<span>
					{userStatus}
				</span>
			</div>
			<Link href={`/messages/${id}`}>Message</Link>
			{/*<FollowButton*/}
			{/*	userId={id}*/}
			{/*	isFollowed={followed}*/}
			{/*/>*/}
		</div>
	);
};