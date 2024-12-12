import { useEcho } from "@/shared/lib/useEcho"
import { useUserStore } from "@/shared"

type Params = {
	chatId: number | null
}

export const useTypingWs = ({ chatId }: Params) => {
	const { id } = useUserStore()
	const Echo = useEcho()

	const typingWSHandle = () => {
		if (Echo) {
			// @ts-ignore
			Echo.private(`chat.${chatId}`).whisper("typing", {
				id: id,
				typing: true,
			})
		}
	}

	return { typingWSHandle }
}
