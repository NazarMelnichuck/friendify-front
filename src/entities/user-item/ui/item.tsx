import { FC, ReactNode, SetStateAction, useState } from "react"
import { cn } from "@/shared/lib/utils"
import { Send } from "lucide-react"
import { FriendStatus, User } from "../../../../global"
import { NavLink } from "@/shared"
import { OnlineIndicator } from "@/shared/ui/online-indicator"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"
import { FriendshipButton } from "@/feature/friendship-button"

type Props = {
	data: User
	color?: "darker" | "lighter"
	actions?: ReactNode
	onlineIndicator?: {
		isActive: boolean
		isOnline: boolean
	}
	onFriendStatusChange?: (userId: number) => void
}

export const Item: FC<Props> = ({
	data: { id, username, image, friend_status },
	actions,
	color = "lighter",
	onlineIndicator,
	onFriendStatusChange
}) => {
	const [ friendStatusData, setFriendStatusData ] = useState<FriendStatus | null>(friend_status)

	const updateFriendStatus = (newFriendStatus: SetStateAction<FriendStatus | null>) => {
		setFriendStatusData(newFriendStatus)
		onFriendStatusChange?.(id)
	}

	return (
		<div
			className={ cn(
				"flex items-center gap-4 p-3 shadow-shadow-block rounded-container transition-all duration-200 mr-2",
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
			{friendStatusData && friendStatusData.status === FriendStatusValue.FRIEND && (
				<NavLink
					href={ `/messages/${username}` }
					variant="light"
				>
					<Send />
				</NavLink>
			)}
			<FriendshipButton
				id={ id }
				friendStatusData={ friend_status }
				setFriendStatusData={ updateFriendStatus }
			/>
			{actions && actions}
		</div>
	)
}
