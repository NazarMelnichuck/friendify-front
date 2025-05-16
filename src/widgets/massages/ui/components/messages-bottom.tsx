import { FC, useEffect, useState } from "react"
import { useMessagesContext } from "@/widgets/massages/model/messages-provider"
import { MessageRefused } from "@/widgets/massages/ui/components/message-refused"
import { MessageInput } from "@/feature/send-massage/ui/massage-input"
import { FriendStatus, User } from "../../../../../global"
import { useNotificationsStore } from "@/shared/stores"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"

type Props = {
	friend: User
	chat_id: number | null
	allowChat: boolean
}

export const MessagesBottom: FC<Props> = ({ friend, chat_id, allowChat }) => {
	const [ userRelation, setUserRelation ] = useState<FriendStatus>(friend.friend_status)
	const friendsRelationsData = useNotificationsStore(state => state.friends.friendRelationsData)

	const {
		messagesIsAllowed,
		setMessagesIsAllowed,
		setIsNewMyMessage
	} = useMessagesContext()
	
	useEffect(() => {
		setMessagesIsAllowed(allowChat)
	}, [ allowChat ])

	useEffect(() => {
		const relation = friendsRelationsData.find(item => item.user_id === friend.id)
		if (relation) {
			setUserRelation(relation)
		}
	}, [ friendsRelationsData ])

	console.log("userRelation", userRelation)

	useEffect(() => {
		if (!userRelation) return

		if (
			userRelation.status === FriendStatusValue.NOT_FRIEND
			|| userRelation.status === FriendStatusValue.PENDING
		){
			setMessagesIsAllowed(false)
		} else {
			setMessagesIsAllowed(true)
		}
	}, [ userRelation ])

	return (
		!messagesIsAllowed
			? (
				<MessageRefused
					id={ friend.id }
					friendStatus={ userRelation }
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