import { useEcho } from "@/shared/lib/useEcho"
import { useUserStore } from "@/shared"

type Params = {
	chatId: number | null
}

export const useTypingWs = ({ chatId }: Params) => {
	const { user } = useUserStore()
	const Echo = useEcho()

	const typingWSHandle = () => {
		if (Echo) {
			// @ts-ignore
			Echo.private(`chat.${chatId}`).whisper("typing", {
				id: user.id,
				typing: true,
			})
		}
	}

	return { typingWSHandle }
}
