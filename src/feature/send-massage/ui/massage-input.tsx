"use client";

import React, { FC, useState } from "react";
import { Textarea } from "@/shared";
import { useSendApi } from "@/feature/send-massage/api/use-send-api";
import { Send } from "lucide-react";

type Props = {
	chat_id: string
};

export const MassageInput: FC<Props> = ({ chat_id }) => {
	const [message, setMessage] = useState("")

	const { mutate: sendMassage } = useSendApi({ chat_id });

	const sendMassageHandler = (e: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLTextAreaElement>) => {
		e.preventDefault();
		sendMassage({ message });
		setMessage("");
	}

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
				<Send stroke="white"/>
			</button>
		</form>
	);
};