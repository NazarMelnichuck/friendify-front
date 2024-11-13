"use client"

import React, { FC, useState } from "react"
import { Textarea } from "@/shared"
import { useSendApi } from "@/feature/send-massage/api/use-send-api"
import { Send } from "lucide-react"

type Props = {
	chat_id: string
}

export const MassageInput: FC<Props> = ({ chat_id }) => {
	const [message, setMessage] = useState("")

	const { mutate: sendMassage } = useSendApi({ chat_id })

	const sentMessage = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
		if (e.key === "Enter") {
			e.preventDefault()
			sendMassage({ content: message })
			setMessage("")
		}
	}

	return (
		<form className="flex bg-blue-950/80">
			<Textarea
				placeholder="Type message"
				className="text-white rounded-none placeholder:text-gray-300 resize-none"
				value={message}
				onChange={(e) => setMessage(e.target.value)}
				onKeyDown={sentMessage}
			/>
			<button className="p-3" type="submit">
				<Send stroke="white" />
			</button>
		</form>
	)
}
