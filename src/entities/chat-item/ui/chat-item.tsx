import { FC } from "react"
import { ChatListItemType } from "@/widgets/chat-list/api/types"
import { cn } from "@/shared/lib/utils"
import { UserImage } from "@/shared"
import { Indicator } from "@mantine/core"
import { Link } from "@/shared/lib/i18n"

type Props = {
	data: ChatListItemType
	isOpen: boolean
	isOnline: boolean
	newMessageCount: number
	classNames?: {
		root?: string
		img?: string
		content?: string
	}
}

export const ChatItem: FC<Props> = ({ data: { friend, last_message }, isOpen, isOnline, newMessageCount, classNames }) => {
	return (
		<Link
			href={ `/messages/${friend.username}` }
			className={ cn("flex gap-4 bg-white p-3 w-full transition-all duration-200", {
				"bg-status-active": isOpen,
				"hover:bg-blue-100": !isOpen,
			},classNames?.root) }
		>
			<Indicator
				label={ newMessageCount }
				disabled={ newMessageCount === 0 }
				offset={ 5 }
				size={ 25 }
				withBorder
			>
				<UserImage
					image={ friend.image }
					username={ friend.username }
					onlineIndicator={{
						isOnline: isOnline,
						isActive: true
					}}
				/>
			</Indicator>
			<div className={ `flex flex-col items-start gap-2 w-[calc(100%-70px)] ${classNames?.content}` }>
				<span
					className={ cn("font-bold transition-all", {
						"text-white": isOpen,
						"text-dark": !isOpen,
					}) }
				>
					{ friend.username }
				</span>
				{ last_message && (
					<span
						className={ cn("transition-all truncate w-full", {
							"text-white": isOpen,
							"text-gray-primary": !isOpen,
						}) }
					>
						{ last_message.content }
					</span>
				) }
			</div>
		</Link>
	)
}
