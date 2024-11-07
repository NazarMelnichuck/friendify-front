import { $axios } from "@/shared/api/axios-instance"
import { useEffect, useState } from "react"
import Echo from "laravel-echo"

declare global {
	interface Window {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		Pusher: any
	}
}

import Pusher from "pusher-js"
window.Pusher = Pusher

export const useEcho = () => {
	const [echoInstance, setEchoInstance] = useState<Echo | null>(null)

	useEffect(() => {
		const echo = new Echo({
			broadcaster: "reverb",
			key: process.env.NEXT_PUBLIC_REVERB_APP_KEY,
			wsHost: process.env.NEXT_PUBLIC_REVERB_HOST,
			wsPort: process.env.NEXT_PUBLIC_REVERB_PORT,
			wssPort: process.env.NEXT_PUBLIC_REVERB_PORT,
			forceTLS:
				(process.env.NEXT_PUBLIC_REVERB_SCHEME ?? "https") === "https",
			enabledTransports: ["ws", "wss"],
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			authorizer: (channel: any, options: any) => {
				return {
					// eslint-disable-next-line @typescript-eslint/no-explicit-any
					authorize: (socketId: any, callback: any) => {
						$axios
							.post("/api/broadcasting/auth", {
								socket_id: socketId,
								channel_name: channel.name,
							})
							.then((response) => {
								callback(false, response.data)
							})
							.catch((error) => {
								callback(true, error)
							})
					},
				}
			},
		})

		setEchoInstance(echo)
	}, [])

	return echoInstance
}
