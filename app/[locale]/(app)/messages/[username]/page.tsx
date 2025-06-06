import { Messages } from "@/widgets/massages"
import { Metadata } from "next"

type Props = {
	params: Promise<{ username: string }>
}

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
	const { username } = await params

	return {
		title: `Messages | ${username}`,
	}
}

export default function MessagesPage() {
	return <Messages />
}
