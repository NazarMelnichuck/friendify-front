import { FC, ReactNode } from "react"
import { cn } from "@/shared/lib/utils"
import { Send } from "lucide-react"
import { User } from "../../../../global"
import { NavLink } from "@/shared"
import { OnlineIndicator } from "@/shared/ui/online-indicator"
import { FriendStatusValue } from "@/app/(app)/users/components/users-list/model/types"
import { AcceptButton, FollowButton } from "@/feature/follow-button"

type Props = {
	data: User
	color?: "darker" | "lighter"
	actions?: ReactNode
	onlineIndicator?: {
		isActive: boolean
		isOnline: boolean
	}
}

export const Item: FC<Props> = ({
	data: { id, username, image, friend_status },
	actions,
	color = "lighter",
	onlineIndicator
}) => {
	return (
		<div
			className={ cn(
				" flex items-center gap-4 p-3 shadow-shadow-block rounded-container transition-all duration-200 mr-2",
				{
					"bg-blue-900/90": color === "darker",
					"bg-white": color === "lighter"
				}
			) }
		>
			<div className="relative flex-shrink-0">
				<img
					className="size-12 rounded-full"
					src={ image || "https://cdn-icons-png.flaticon.com/512/6596/6596121.png" }
					alt={ username }
				/>
				{onlineIndicator?.isActive && <OnlineIndicator isOnline={ onlineIndicator.isOnline } />}
			</div>
			<div className="flex flex-col mr-auto min-w-0">
				<span className="text-[20px] font-bold truncate w-full">{username}</span>
			</div>
			{friend_status && friend_status.status === FriendStatusValue.FRIEND && (
				<NavLink
					href={ `/messages/${username}` }
					variant="light"
				>
					<Send />
				</NavLink>
			)}
			{friend_status?.status === FriendStatusValue.PENDING && !friend_status.is_sender
				? (
					<AcceptButton
						userId={ id }
						friendStatus={ friend_status }
					/>
				) : (
					<FollowButton
						userId={ id }
						friendStatus={ friend_status }
					/>
				)}
			{actions && actions}
		</div>
	)
}
