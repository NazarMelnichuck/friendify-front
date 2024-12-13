import { FC } from "react"
import { cn } from "@/shared/lib/utils"
import { OnlineIndicator } from "@/shared"
import Link from "next/link"
import { MassageNotificationsProps } from "@/widgets/notifications/ui/notifications"


export const NewMassageToast: FC<MassageNotificationsProps> = ({ massage_id, type, id, friend, content, chat_id }) => {
	return (
		<Link
			href={`/messages/${friend.username}`}
			className={cn("flex gap-4 bg-white p-3 w-full transition-all duration-200")}
		>
			<div className="relative">
				<img
					className="w-14 h-14 object-cover rounded-full" src={friend.image}
					alt="avatar" />
			</div>
			<div className="flex flex-col items-start gap-2 w-[calc(100%-70px)]">
				<span
					className={cn("font-bold transition-all")}
				>
					{friend.username}
				</span>
				<span
					className={cn("transition-all truncate w-full")}
				>
					{content}
				</span>
			</div>
		</Link>
	)
}