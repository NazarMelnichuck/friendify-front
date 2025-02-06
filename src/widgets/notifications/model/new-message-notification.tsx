import toast from "react-hot-toast"
import { NewMassageToast } from "@/widgets/notifications/ui/components/new-massage-toast"
import { User } from "../../../../global"
import { NotificationBase } from "@/widgets/notifications/model/type"

export type MassageNotificationsProps = {
	data: {
		id: number
		chat_id: number
		content: string
		massage_id: number
		type: string
		friend: User
	}
} & NotificationBase

export const newMessageNotification = (message: MassageNotificationsProps) => {
	const userChat = window.location.pathname.includes("/messages/" + message.data.friend.username)

	if (!userChat) {
		toast(() => (
			<NewMassageToast
				onClick={ () => toast.dismiss() }
				{ ...message.data }
			/>
		));
	}
}