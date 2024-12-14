import { FC } from "react"
import { ChatListItemType } from "@/widgets/chat-list/api/types"
import Link from "next/link"
import { cn } from "@/shared/lib/utils"
import { OnlineIndicator } from "@/shared"

type Props = {
	data: ChatListItemType
	isOpen: boolean
	isOnline: boolean
	classNames?: {
		root?: string
		img?: string
		content?: string
	}
}

export const ChatItem: FC<Props> = ({ data: { friend, last_message }, isOpen, isOnline, classNames }) => {
	return (
		<Link
			href={`/messages/${friend.username}`}
			className={cn("flex gap-4 bg-white p-3 w-full transition-all duration-200", {
				"bg-status-active": isOpen,
				"hover:bg-blue-100": !isOpen,
			},classNames?.root)}
		>
			<div className="relative">
				<img
					className={`w-14 h-14 object-cover rounded-full ${classNames?.img}`}
					src={friend.image}
					alt="avatar"
				/>
				<OnlineIndicator isOnline={isOnline} />
			</div>
			<div className={`flex flex-col items-start gap-2 w-[calc(100%-70px)] ${classNames?.content}`}>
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
