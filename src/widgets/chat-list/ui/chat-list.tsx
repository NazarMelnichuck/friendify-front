"use client";

import { FC } from "react";
import { ChatItem }  from "@/entities/chat-item";
import styles from "@/widgets/chat-list/ui/chat.module.scss";
import { useQuery } from "react-query";
import { chatListApi } from "@/widgets/chat-list/api/chat-list-api";
import { useParams } from "next/navigation";

type Props = {};

export const ChatList: FC<Props> = ({}) => {
	const { data: chats } = useQuery({
		queryKey: ["chat-list"],
		queryFn: async () => await chatListApi.getChatList(),
	})

	const { chat_id } = useParams();

	return (
		<section className={styles.block}>
			<h1 className={styles.title}>Messages</h1>
			{chats?.data.length && chats.data.map((chat) => (
				<ChatItem
					data={chat}
					isOpen={Number(chat_id) == chat.id}
					key={chat.id}
				/>
			))}
		</section>
	);
};