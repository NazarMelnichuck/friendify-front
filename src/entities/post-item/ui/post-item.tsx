import React, { FC } from "react"
import { Block, ImageSlider } from "@/shared"
import { User } from "../../../../global"
import { Divider } from "@mantine/core"

type Props = {
	actions: React.ReactNode
	data: {
		id: number
		user: User
		content: string
		images: string[]
		created_at: string
	}
};

export const PostItem: FC<Props> = ({ data, actions }) => {
	const time = new Date(data.created_at).toLocaleTimeString(
		"uk-UA",
		{
			day: "2-digit",
			month: "2-digit",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
		}
	)

	return (
		<Block
			classNames={{
				container: "flex flex-col gap-4"
			}}
		>
			<div className="flex justify-between items-center">
				<div className="flex gap-2 items-center">
					<img
						src={ data.user.image }
						className="rounded-full w-10 h-10"
						alt={ data.user.username }
					/>
					<h3>{ data.user.username }</h3>
				</div>
				<span className="text-gray-400">{ time }</span>
			</div>
			<Divider />
			{ data.images && (
				<ImageSlider
					images={ data.images }
					height={ 500 }
				/>
			) }
			<p>{ data.content }</p>
			<div>
				{ actions }
			</div>
		</Block>
	)
}