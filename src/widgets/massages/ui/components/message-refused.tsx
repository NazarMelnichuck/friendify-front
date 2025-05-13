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
		<div className="flex items-center justify-between bg-white px-4 py-6">
			<div>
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