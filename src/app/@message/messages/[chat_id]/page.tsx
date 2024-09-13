import { Messages } from "@/widgets/massages";

type Props = {
	params: {
		chat_id: string
	}
};

export default function MessagesPage({ params: { chat_id } }: Props) {
	return (
		<div>
			<Messages/>
			<h1>{chat_id}</h1>
		</div>
	);
};