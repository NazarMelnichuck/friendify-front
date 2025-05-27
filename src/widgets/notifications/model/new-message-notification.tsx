import toast from "react-hot-toast"
import { NewMassageToast } from "@/widgets/notifications/ui/components/new-massage-toast"
import { User } from "../../../../global"
import { NotificationBase } from "@/widgets/notifications/types/type"
import { useNotificationsStore } from "@/shared/stores"

export type MassageNotificationsProps = {
	id: number
	chat_id: number
	content: string
	message_id: number
	type: string
	friend: User
}

export type MassageNotification = {
	data: MassageNotificationsProps
} & NotificationBase

export const newMessageNotification = (message: MassageNotification) => {
	const inCurrentChatPage = window.location.pathname.includes("/messages/" + message.data.friend.username)

	if (!inCurrentChatPage) {
		useNotificationsStore.getState().chat.setNewChatMessage(message.data.chat_id, message.data.message_id)

		toast(() => (
			<NewMassageToast
				onClick={ () => toast.dismiss() }
				{ ...message.data }
			/>
		));
	}
}