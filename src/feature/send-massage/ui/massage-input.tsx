"use client";

import React, { FC, useEffect, useState } from "react";
import { Textarea } from "@/shared";
import { useSendApi } from "@/feature/send-massage/api/use-send-api";
import { Send } from "lucide-react";
import useWebSocket from "react-use-websocket";

type Props = {
	chat_id: string
};

export const MassageInput: FC<Props> = ({ chat_id }) => {
	const [message, setMessage] = useState("")

	const { mutate: sendMassage } = useSendApi({ chat_id });

	const {
		sendMessage,
		lastMessage,
		readyState,
		getWebSocket
	} = useWebSocket("wss://demo.piesocket.com/v3/channel_123?api_key=VCXCEuvhGcBDP7XhiJJUDvR1e1D3eiVjgZ9VRiaV&notify_self", { onClose: () => console.log("closed") });

	const sendMassageHandler = (e: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLTextAreaElement>) => {
		e.preventDefault();
		sendMessage("Hello, WebSocket!");

		console.log(getWebSocket())
		// sendMassage({ message });
		setMessage("");
	}

	console.log(lastMessage)

	return (
		<form className="flex bg-blue-950/80">
			<Textarea
				placeholder="Type message"
				className="text-white rounded-none placeholder:text-gray-300 resize-none"
				value={message}
				onChange={(e) => setMessage(e.target.value)}
				onKeyDown={(e) => e.key === "Enter" && sendMassageHandler(e as React.KeyboardEvent<HTMLTextAreaElement>)}
			/>
			<button
				className="p-3"
				type="submit"
				onClick={(e) => sendMassageHandler(e)}
			>
				<Send stroke="white" />
			</button>
		</form>
	);
};