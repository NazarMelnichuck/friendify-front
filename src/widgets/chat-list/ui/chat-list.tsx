"use client";

import { FC } from "react";
import { ChatItem }  from "@/entities/chat-item";
import styles from "@/widgets/chat-list/ui/chat.module.scss";
import { useQuery } from "react-query";
import { $axios } from "@/shared/api/axios-instance";
import { chatListApi } from "@/widgets/chat-list/api/chat-list-api";
import { useParams } from "next/navigation";
import { cn } from "@/shared/lib/utils";
import Link from "next/link";

type Props = {};

export const ChatList: FC<Props> = ({}) => {
	const { data: chats } = useQuery({
		queryKey: "chat-list",
		queryFn: async () => await chatListApi.getChatList(),
	})

	// const { chat_id } = useParams()

	return (
		<section className={styles.block}>
			<h1 className={styles.title}>Messages</h1>
			{chats?.data.length && chats.data.map((chat) => <ChatItem data={chat} key={chat.id}/>)}
			{/*<Link*/}
			{/*	href={"/message/123"}*/}
			{/*	onClick={() => console.log("Chat item clicked")}*/}
			{/*	className={cn("flex gap-4 bg-blue-200/30 p-3 rounded-3xl hover:bg-blue-400/50 transition-all duration-200", {*/}
			{/*		// "bg-blue-100": isOpen*/}
			{/*	})}*/}
			{/*>*/}
			{/*	<img*/}
			{/*		className="w-14 h-14 object-cover rounded-full"*/}
			{/*		src={"https://randomuser.me/api/portraits"}*/}
			{/*		alt="avatar"*/}
			{/*	/>*/}
			{/*	<div className="flex flex-col items-start gap2">*/}
			{/*		<span className="text-white font-bold">test</span>*/}
			{/*		<p className="text-white/50">message</p>*/}
			{/*	</div>*/}
			{/*</Link>*/}
		</section>
	);
};