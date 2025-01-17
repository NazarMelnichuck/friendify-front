import { FriendStatusValue } from "@/feature/friendship-button/model/type"

declare module "*.svg" {
	import React from "react"
	const SVG: React.VFC<React.SVGProps<SVGSVGElement>>
	export default SVG
}

export type Meta = {
	current_page: number
	from: number
	last_page: number
	path: string
	per_page: number
	to: number
	total: number
	links: {
		url: string | null
		label: string
		active: boolean
	}[]
}

export type FriendStatus = {
	id: number | null
	status: FriendStatusValue
	is_sender: boolean | null
}

export type User = {
	id: number
	username: string
	email: string
	image: string
	friend_status: FriendStatus
}
