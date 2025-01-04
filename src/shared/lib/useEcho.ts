import { $axios } from "@/shared/api/axios-instance"

import { useEffect, useState } from "react"
import Echo from "laravel-echo"
import Pusher from "pusher-js"

declare global {
	interface Window {
		Echo: Echo
		Pusher: typeof Pusher
	}
}

export const useEcho = () => {
	const [ echo, setEcho ] = useState<Echo | undefined>(undefined)

	const token = localStorage.getItem("token")

	useEffect(() => {
		// Initialize Pusher and Echo
		window.Pusher = window.Pusher || Pusher

		window.Echo = new Echo({
			broadcaster: "reverb",
			key: process.env.NEXT_PUBLIC_REVERB_APP_KEY,
			wsHost: process.env.NEXT_PUBLIC_REVERB_HOST,
			wsPath: process.env.NEXT_PUBLIC_REVERB_PATH,
			wsPort: process.env.NEXT_PUBLIC_REVERB_PORT,
			wssPort: process.env.NEXT_PUBLIC_REVERB_PORT,
			forceTLS: false,
			enabledTransports: [ "ws" ],
			withCredentials: true,
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			authorizer: (channel: any, options: any) => {
				return {
					// eslint-disable-next-line @typescript-eslint/no-explicit-any
					authorize: (socketId: any, callback: any) => {
						$axios
							.post("/broadcasting/auth", {
								socket_id: socketId,
								channel_name: channel.name,
							}, {
								withCredentials: true,
								headers: {
									"Authorization": `Bearer ${token}`
								}
							})
							.then((response) => {
								console.log("Echo auth response", response)
								callback(false, response)
							})
							.catch((error) => {
								console.error("Echo auth error response", error)
								callback(true, error)
							})
					},
				}
			},
		})

		setEcho(window.Echo)
	}, [])

	return echo
}
