"use client"

import { FC } from "react"
import { cn } from "@/shared/lib/utils"

import { useUserStore } from "@/shared"

import { Message } from "@/widgets/massages/api/use-get-messages-api"
import { clsx } from "clsx"

type Props = {
	data: Message
}

export const Item: FC<Props> = ({ data: { user, chat_id, content, created_at, updated_at } }) => {
	const { user: me } = useUserStore()

	const time = new Date(created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })

	return (
		<div className="flex flex-col gap-5">
			<div
				className={ cn("flex items-center gap-3", {
					"self-end flex-row-reverse ml-[50px]": me.id === user.id,
					"mr-[50px]": me.id !== user.id,
				}) }
			>
				{ /*<img src={user.image} className="rounded-full self-end w-10 h-10 object-cover" alt="avatar" />*/ }
				<div
					className={ cn("flex flex-col gap-1 bg-white px-4 py-3 rounded-[15px] max-w-[400px]", {
						"rounded-br-none bg-green-300  dark:bg-blue-200/70": me.id === user.id,
						"rounded-bl-none": me.id !== user.id,
					}) }
				>
					<span className="">{ content }</span>
					<span
						className={ clsx("text-[12px]", {
							"text-gray-600 self-end": me.id === user.id,
							"text-gray-500": me.id !== user.id,
						}) }
					>
						{ time }
					</span>
				</div>
			</div>
		</div>
	)
}
