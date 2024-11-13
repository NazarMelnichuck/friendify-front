"use client"

import { FC, useEffect, useState } from "react"
import { useParams } from "next/navigation"

import { MassageItem } from "@/entities/massage-item"
import { MassageInput } from "@/feature/send-massage/ui/massage-input"
import { useGetMessageWs } from "@/widgets/massages/api/use-get-message-ws"

import {
	Massage,
	useGetMessagesApi,
} from "@/widgets/massages/api/use-get-messages-api"

export const Messages: FC = ({}) => {
	const [messages, setMessages] = useState<Massage[]>()

	const { chat_id } = useParams<{ chat_id: string }>()

	const { data } = useGetMessagesApi(chat_id)
	const newMessage = useGetMessageWs({ chatId: chat_id })

	useEffect(() => {
		if (data && data.data.data) {
			setMessages(data.data.data)
		}
	}, [data])

	useEffect(() => {
		if (newMessage) {
			setMessages((prev) => [...(prev || []), newMessage.message])
		}
	}, [newMessage])

	return (
		<div className="flex flex-col bg-blue-900/40">
			<div className="w-full p-3 bg-blue-950/80">
				{/*<span className="text-[24px] text-white">{data?.data.name}</span>*/}
			</div>
			<div className="flex flex-col-reverse p-5 h-[64%] overflow-auto">
				<div className="flex flex-col gap-2">
					{messages?.map((item) => (
						<MassageItem data={item} key={item.id} />
					))}
				</div>
			</div>
			<MassageInput chat_id={chat_id} />
		</div>
	)
}
