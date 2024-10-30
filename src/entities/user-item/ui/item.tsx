import { FC, ReactNode } from "react"
import { cn } from "@/shared/lib/utils"
import Link from "next/link"
import { Send } from "lucide-react"
import { User } from "../../../../global"
import { NavLink } from "@/shared"

type Props = {
	data: User
	color?: "darker" | "lighter"
	followButton: ReactNode
}

export const Item: FC<Props> = ({
	data: { id, username, image, email, friend_status },
	followButton,
	color = "lighter",
}) => {
	return (
		<div
			className={cn(
				"flex items-center gap-4 p-3 shadow-shadow-back rounded-container transition-all duration-200 mr-2",
				{
					"bg-blue-900/90": color === "darker",
					"bg-white": color === "lighter",
				},
			)}
		>
			<img
				className="size-12"
				src={image || "https://cdn-icons-png.flaticon.com/512/6596/6596121.png"}
				alt={username}
			/>
			<div className="flex flex-col mr-auto">
				<span className="text-[20px] font-bold">{username}</span>
			</div>
			{friend_status && friend_status.status === "accepted" && (
				<NavLink
					href={`/messages/${id}`}
					variant="light"
				>
					<Send />
				</NavLink>
			)}
			{followButton}
		</div>
	)
}
