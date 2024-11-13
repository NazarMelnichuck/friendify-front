"use client"

import { FC } from "react"
import { cn } from "@/shared/lib/utils"

import { useUserStore } from "@/shared"

import { Massage } from "@/widgets/massages/api/use-get-messages-api"

type Props = {
	data: Massage
}

export const Item: FC<Props> = ({
	data: { user, chat_id, content, created_at, updated_at },
}) => {
	const { id } = useUserStore()

	return (
		<div className="flex flex-col gap-5">
			<div
				className={cn("flex items-center gap-3", {
					"self-end": id === user.id,
					"flex-row-reverse": id === user.id,
				})}
			>
				<img
					src={user.image}
					className="rounded-full w-10 h-10 object-cover"
					alt="avatar"
				/>
				<div
					className={cn("bg-blue-950 px-4 py-3 rounded-3xl", {
						"rounded-br-none": id === user.id,
						"rounded-bl-none": id !== user.id,
					})}
				>
					<span className="text-white">{content}</span>
				</div>
			</div>
		</div>
	)
}
