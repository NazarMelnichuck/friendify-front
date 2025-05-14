import toast from "react-hot-toast"
import { NotificationBase } from "@/widgets/notifications/types/type"
import { User } from "../../../../global"
import { FriendToast } from "@/widgets/notifications/ui/components/friend-toast"
import { FriendshipButton } from "@/feature/friendship-button"
import { NavLink } from "@/shared"
import { Send } from "lucide-react"
import { useNotificationsStore } from "@/shared/stores"

enum FriendNotificationType {
	NEW_REQUEST = "new_request",
	FRIEND_REQUEST_ACCEPTED = "friend_request_accepted",
	SENDER_CANCEL_REQUEST = "sender_cancel_request",
}

export interface FriendNotification extends NotificationBase {
	notification_type: FriendNotificationType
	user: User
}

export const friendNotification = ({ notification_type, user }: FriendNotification) => {
	const newRelationHandler = useNotificationsStore.getState().friends.setFriendRequestRelation
	const removeRelationHandler = useNotificationsStore.getState().friends.removeFriendRequestRelation

	if (notification_type === FriendNotificationType.NEW_REQUEST) {
		const friendStatus = {
			...user.friend_status,
			is_sender: false
		}

		newRelationHandler(friendStatus)

		toast(() => (
			<FriendToast
				user={ user }
				message="New invite"
				actions={
					<FriendshipButton
						id={ user.id }
						friendStatus={ friendStatus }
						onStatusChange={ () => toast.dismiss() }
					/>
				}
			/>
		))
	} else if (notification_type === FriendNotificationType.FRIEND_REQUEST_ACCEPTED) {
		removeRelationHandler(user.friend_status)

		toast(() => (
			<FriendToast
				user={ user }
				message="Accepted your invite"
				actions={
					<NavLink
						href={ `/messages/${user.username}` }
						onClick={ () => toast.dismiss() }
					>
						<Send />
					</NavLink>
				}
			/>
		))
	} else if (notification_type === FriendNotificationType.SENDER_CANCEL_REQUEST) {
		toast(() => (
			<FriendToast
				user={ user }
				message="Oops! This user has canceled the invite"
			/>
		))
	}
}