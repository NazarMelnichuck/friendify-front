import React, { FC } from "react"
import { cn } from "@/shared/lib/utils"
import Link from "next/link"
import { UserImage } from "@/shared"
import { MassageNotificationsProps } from "@/widgets/notifications/model/new-message-notification"

type Props = {
	onClick?: (e: React.MouseEvent) => void
} & MassageNotificationsProps

export const NewMassageToast: FC<Props> = ({ massage_id, type, id, friend, content, chat_id, onClick }) => {
	return (
		<Link
			href={ `/messages/${friend.username}` }
			className={ cn("flex gap-4 bg-white transition-all duration-200") }
			onClick={ onClick }
		>
			<div className="relative">
				<UserImage
					image={ friend.image }
					username={ friend.username }
				/>
			</div>
			<div className="flex flex-col items-start gap-2 w-[calc(100%-70px)]">
				<span
					className={ cn("font-bold transition-all") }
				>
					{ friend.username }
				</span>
				<span
					className={ cn("transition-all truncate w-full") }
				>
					{ content }
				</span>
			</div>
		</Link>
	)
}