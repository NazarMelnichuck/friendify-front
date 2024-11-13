"use client"

import { FC } from "react"
import { cn } from "@/shared/lib/utils"

import { useUserStore } from "@/shared"

import { Message } from "@/widgets/massages/api/use-get-messages-api"

type Props = {
	data: Message
}

export const Item: FC<Props> = ({
	data: { user, chat_id, content, created_at, updated_at },
}) => {
	const { id } = useUserStore()

	return (
		<div className="flex flex-col gap-5">
			<div
				className={cn("flex items-center gap-3", {
					"self-end flex-row-reverse ml-[50px]": id === user.id,
					"mr-[50px]": id !== user.id,
				})}
			>
				{/*<img*/}
				{/*	src={user.image}*/}
				{/*	className="rounded-full self-end w-10 h-10 object-cover"*/}
				{/*	alt="avatar"*/}
				{/*/>*/}
				<div
					className={cn(
						"bg-white px-4 py-3 rounded-[15px] max-w-[400px]",
						{
							"rounded-br-none bg-green-300": id === user.id,
							"rounded-bl-none": id !== user.id,
						},
					)}
				>
					<span className="">{content}</span>
				</div>
			</div>
		</div>
	)
}
