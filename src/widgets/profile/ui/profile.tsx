import React, { FC, ReactNode } from "react"
import { Title } from "@mantine/core"
import { PostsWidget } from "@/widgets/posts-widget"

type Props = {
	userId: number
	profileHeader: ReactNode
	isMyProfile?: boolean
};

export const Profile: FC<Props> = ({
	userId,
	profileHeader,
	isMyProfile = false
}) => {
	const postText = isMyProfile ? "My posts" : "Posts"

	return (
		<div className="flex flex-col gap-5">
			{ profileHeader }
			<Title order={ 2 }>{ postText }</Title>
			<PostsWidget
				userId={ userId }
				isMyProfile={ isMyProfile }
			/>
		</div>
	)
}