import { FC } from "react"
import { FriendshipButton } from "@/feature/friendship-button"
import { FriendStatus } from "../../../../../global"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"

type Props = {
	id: number
	friendStatus: FriendStatus | null
	onMessageAllowed: (isAllowed: true) => void
};

export const MessageRefused: FC<Props> = ({ id, friendStatus, onMessageAllowed }) => {

	const updateFriendStatus = (userId: number, newStatus: FriendStatus) => {
		if (newStatus.status === FriendStatusValue.FRIEND) {
			onMessageAllowed(true)
		}
	}

	return (
		<div className="flex flex-col items-center justify-between gap-5 bg-white px-4 py-6 md:flex-row">
			<div className="w-full text-center md:text-left">
				<p>Sending messages is not available to this user</p>
				<p>Add this user to yours friend list</p>
			</div>
			<FriendshipButton
				id={ id }
				friendStatus={ friendStatus }
				onStatusChange={ updateFriendStatus }
			/>
		</div>
	)
}