import { FC } from "react"
import { ChatListItemType } from "@/widgets/chat-list/api/types"
import Link from "next/link"
import { cn } from "@/shared/lib/utils"

type Props = {
	data: ChatListItemType
	isOpen: boolean
}

export const ChatItem: FC<Props> = ({
	data: { id, friend, last_message },
	isOpen,
}) => {
	return (
		<Link
			href={`/messages/${id}`}
			className={cn(
				"flex gap-4 bg-blue-200/30 p-3 rounded-3xl transition-all duration-200",
				{
					"bg-blue-500/40": isOpen,
					"hover:bg-blue-400/50": !isOpen,
				},
			)}
		>
			<img
				className="w-14 h-14 object-cover rounded-full"
				src={friend.image}
				alt="avatar"
			/>
			<div className="flex flex-col items-start gap2">
				<span className="text-white font-bold">{friend.username}</span>
				<p className="text-white/50">{last_message}</p>
			</div>
		</Link>
	)
}
