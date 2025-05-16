import { FC } from "react"
import { FriendshipButton } from "@/feature/friendship-button"
import { FriendStatus } from "../../../../../global"

type Props = {
	id: number
	friendStatus: FriendStatus | null
};

export const MessageRefused: FC<Props> = ({ id, friendStatus }) => {

	console.log("messageRefused", friendStatus)
	return (
		<div className="flex flex-col items-center justify-between gap-5 bg-white px-4 py-6 md:flex-row">
			<div className="w-full text-center md:text-left">
				<p>Sending messages is not available to this user</p>
				<p>Add this user to yours friend list</p>
			</div>
			<FriendshipButton
				id={ id }
				friendStatus={ friendStatus }
			/>
		</div>
	)
}