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
				"flex gap-4 bg-white p-3 w-full transition-all duration-200",
				{
					"bg-status-active": isOpen,
					"hover:bg-blue-100": !isOpen,
				},
			)}
		>
			<img
				className="w-14 h-14 object-cover rounded-full"
				src={friend.image}
				alt="avatar"
			/>
			<div className="flex flex-col items-start gap-2 w-[calc(100%-70px)]">
				<span
					className={cn("font-bold transition-all", {
						"text-white": isOpen,
						"text-dark": !isOpen,
					})}
				>
					{friend.username}
				</span>
				{last_message && (
					<span
						className={cn("transition-all truncate w-full", {
							"text-white": isOpen,
							"text-gray-primary": !isOpen,
						})}
					>
						{last_message.content}
					</span>
				)}
			</div>
		</Link>
	)
}
