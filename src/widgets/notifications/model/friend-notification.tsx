import toast from "react-hot-toast"
import { NotificationBase } from "@/widgets/notifications/model/type"
import { User } from "../../../../global"
import { FriendToast } from "@/widgets/notifications/ui/components/friend-toast"
import { FriendshipButton } from "@/feature/friendship-button"
import { NavLink } from "@/shared"
import { Send } from "lucide-react"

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
	if (notification_type === FriendNotificationType.NEW_REQUEST) {
		const friendStatus = {
			...user.friend_status,
			is_sender: false
		}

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