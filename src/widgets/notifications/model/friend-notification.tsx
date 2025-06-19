import toast from "react-hot-toast"
import { NotificationBase } from "@/widgets/notifications/types/type"
import { User } from "../../../../global"
import { FriendToast } from "@/widgets/notifications/ui/components/friend-toast"
import { FriendshipButton } from "@/feature/friendship-button"
import { NavLink } from "@/shared"
import { Send } from "lucide-react"
import { useNotificationsStore } from "@/shared/stores"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"
import { useTranslations } from "next-intl"

enum FriendNotificationType {
	NEW_REQUEST = "new_request",
	FRIEND_REQUEST_ACCEPTED = "friend_request_accepted",
	SENDER_CANCEL_REQUEST = "sender_cancel_request",
	RECEIVER_CANCEL_REQUEST = "receiver_cancel_request",
	FRIEND_DELETED = "friend_deleted",
}

export interface FriendNotification extends NotificationBase {
	notification_type: FriendNotificationType
	user: User
	t: ReturnType<typeof useTranslations<"Notifications.Friends">>
	should_show_toast: boolean
}

export const friendNotification = ({ notification_type, user, should_show_toast, t }: FriendNotification) => {
	const inCurrentChatPage = window.location.pathname.includes("/messages/" + user.username)

	const setFriendRequestRelation = useNotificationsStore.getState().friends.setFriendRequestRelation
	const decrementFriendRequestCount = useNotificationsStore.getState().friends.decrementFriendRequestCount

	const friendStatus = {
		...user.friend_status,
		user_id: user.id,
	}

	if (notification_type === FriendNotificationType.NEW_REQUEST) {
		const overwriteFriendStatus = {
			...friendStatus,
			is_sender: false
		}

		setFriendRequestRelation({ ...friendStatus, status: FriendStatusValue.PENDING, is_sender: false })

		if (inCurrentChatPage) return

		toast(() => (
			<FriendToast
				user={ user }
				message={ t("invited") }
				actions={
					<FriendshipButton
						id={ user.id }
						friendStatus={ overwriteFriendStatus }
						onStatusChange={ () => toast.dismiss() }
					/>
				}
			/>
		))
	} else if (notification_type === FriendNotificationType.FRIEND_REQUEST_ACCEPTED) {
		setFriendRequestRelation({ ...friendStatus, status: FriendStatusValue.FRIEND });

		if (inCurrentChatPage || !should_show_toast) return

		toast(() => (
			<FriendToast
				user={ user }
				message={ t("accepted") }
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
	} else if (
		notification_type === FriendNotificationType.SENDER_CANCEL_REQUEST ||
		notification_type === FriendNotificationType.RECEIVER_CANCEL_REQUEST
	) {
		setFriendRequestRelation({ ...friendStatus, status: FriendStatusValue.NOT_FRIEND });
		decrementFriendRequestCount()
	} else if (notification_type === FriendNotificationType.FRIEND_DELETED) {
		setFriendRequestRelation({ ...friendStatus, status: FriendStatusValue.NOT_FRIEND });
	}
}