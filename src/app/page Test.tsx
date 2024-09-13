import React from "react";
import { ChatList } from "@/widgets/chat-list";
import { Messages } from "@/widgets/massages";

export default function Home() {
	return (
		<div className="grid grid-cols-[minmax(300px,_1fr)_minmax(500px,_1fr)]">
			<ChatList/>
			<Messages/>
		</div>
	)
}
