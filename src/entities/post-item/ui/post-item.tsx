import React, { FC } from "react"
import { Block, ImageSlider, useIsMyProfileLink, UserImage } from "@/shared"
import { User } from "../../../../global"
import Link from "next/link"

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
	const isMe = useIsMyProfileLink(data.user.id)

	const href = isMe ? "/profile" : `/users/${data.user.id}`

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
				<Link
					href={ href }
					className="flex gap-2 items-center"
				>
					<UserImage
						image={ data.user.image }
						username={ data.user.username }
					/>
					<h3>{ data.user.username }</h3>
				</Link>
			</div>
			{ data.images && (
				<ImageSlider
					images={ data.images }
					height={ 500 }
				/>
			) }
			<p>{ data.content }</p>
			<span className="text-3xs text-gray-400">{ time }</span>
			<div>
				{ actions }
			</div>
		</Block>
	)
}