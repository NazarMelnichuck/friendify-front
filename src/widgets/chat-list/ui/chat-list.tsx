"use client"

import { FC } from "react"
import { clsx } from "clsx"
import { useParams } from "next/navigation"

import { ChatItem } from "@/entities/chat-item"

import { useChatApi } from "@/widgets/chat-list/api/chat-list-api"
import { useOnlineUsersStore } from "@/shared/stores/use-online-users-store"
import styles from "@/widgets/chat-list/ui/style.module.scss"
import { useMediaQuery } from "@mantine/hooks"
import { useNotificationsStore } from "@/shared/stores"

type Props = {
	className?: string
}

export const ChatList: FC<Props> = ({ className }) => {
	const { data: chats } = useChatApi()

	const { users } = useOnlineUsersStore()
	const { chat } = useNotificationsStore()

	const matches = useMediaQuery("(min-width: 768px)")

	const { username } = useParams()

	if (!username || matches) {
		return (
			<div className={ clsx(styles.container, className) }>
				{ chats?.data &&
					chats.data.map((el) => (
						<ChatItem
							data={ el }
							isOpen={ username === el.friend.username }
							isOnline={ users.includes(el.friend.id) }
							newMessageCount={
								chat.chatItems.find((chatState) => chatState.id === el.id)?.total || 0
							}
							classNames={{
								root: styles.chatItem,
								img: styles.img,
								content: styles.content,
							}}
							key={ el.id }
						/>
					)) }
			</div>
		)
	} else {
		return null
	}
}
