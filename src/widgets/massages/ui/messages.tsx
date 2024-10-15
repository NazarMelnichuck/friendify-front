"use client";

import { FC } from "react";
import { useParams } from "next/navigation";
import { MassageItem } from "@/entities/massage-item";
import { useGetMessagesApi } from "@/widgets/massages/api/useGetMessagesApi";
import { MassageInput } from "@/feature/send-massage/ui/massage-input";

type Props = {

};

export const Messages: FC<Props> = ({}) => {
	const { chat_id } = useParams<{chat_id: string}>()

	useGetMessagesApi(chat_id)

	return (
		<div className="flex flex-col bg-blue-900/40 h-dvh">
			<div className="w-full p-3 bg-blue-950/80">
				{/*<span className="text-[24px] text-white">{data?.data.name}</span>*/}
			</div>
			<div className="flex flex-col-reverse flex-grow p-5">
				<div className="flex flex-col gap-2">
					{/*{data?.data.messages.map((item) => (*/}
					{/*	<MassageItem*/}
					{/*		image={data.data.image}*/}
					{/*		isSelf={item.isSelf}*/}
					{/*		text={item.text}*/}
					{/*		key={item.id}*/}
					{/*	/>*/}
					{/*))}*/}
				</div>
			</div>
			<MassageInput chat_id={chat_id} />
		</div>
	);
};