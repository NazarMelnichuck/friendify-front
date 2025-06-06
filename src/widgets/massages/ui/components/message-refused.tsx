import { FC } from "react"
import { FriendshipButton } from "@/feature/friendship-button"
import { FriendStatus } from "../../../../../global"
import { useTranslations } from "next-intl"

type Props = {
	id: number
	friendStatus: FriendStatus | null
};

export const MessageRefused: FC<Props> = ({ id, friendStatus }) => {
	const t = useTranslations("Messages")
	return (
		<div className="flex flex-col items-center justify-between gap-5 bg-white px-4 py-6 md:flex-row">
			<div
				className="w-full text-center md:text-left"
				dangerouslySetInnerHTML={{ __html: t.raw("Messages.chatCredentials") }}
			/>
			<FriendshipButton
				id={ id }
				friendStatus={ friendStatus }
			/>
		</div>
	)
}