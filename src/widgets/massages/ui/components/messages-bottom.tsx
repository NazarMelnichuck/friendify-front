import { FC, useEffect } from "react"
import { useMessagesContext } from "@/widgets/massages/model/messages-provider"
import { MessageRefused } from "@/widgets/massages/ui/components/message-refused"
import { MessageInput } from "@/feature/send-massage/ui/massage-input"
import { User } from "../../../../../global"
import { useNotificationsStore } from "@/shared/stores"

type Props = {
	friend: User
	chat_id: number | null
	allowChat: boolean
}

export const MessagesBottom: FC<Props> = ({ friend, chat_id, allowChat }) => {
	const friendsRelations = useNotificationsStore(state => state.friends.friendRequestRelationsData)

	const {
		chatId,
		messagesIsAllowed,
		setMessagesIsAllowed,
		setIsNewMyMessage
	} = useMessagesContext()

	useEffect(() => {
		setMessagesIsAllowed(allowChat)
	}, [ allowChat ])

	useEffect(() => {

	}, [ friendsRelations ])

	return (
		!messagesIsAllowed
			? (
				<MessageRefused
					id={ friend.id }
					friendStatus={ friend.friend_status }
					// onMessageAllowed={ setMessagesIsAllowed }
				/>
			) : (
				<MessageInput
					chatId={ chat_id }
					friendId={ friend.id }
					onSubmit={ () => setIsNewMyMessage?.(true) }
				/>
			)
	)
}