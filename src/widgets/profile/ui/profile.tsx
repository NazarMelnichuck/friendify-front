"use client"

import React, { FC, ReactNode } from "react"
import { Title } from "@mantine/core"
import { PostsWidget } from "@/widgets/posts-widget"
import { PostItem } from "@/entities/post-item"
import { DeletePostButton } from "@/feature/delete-post-button"
import { useTranslations } from "next-intl"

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
	const t = useTranslations("Posts")

	return (
		<div className="flex flex-col gap-5">
			{ profileHeader }
			<Title order={ 2 }>
				{ t("title", {
					myProfile: isMyProfile === true ? "true" : "other"
				}) }
			</Title>
			<PostsWidget
				userId={ userId }
				isMyProfile={ isMyProfile }
			>
				{ (post) => (
					<PostItem
						data={ post }
						actionsTop={
							<DeletePostButton postId={ post.id } />
						}
						key={ post.id }
					/>
				) }
			</PostsWidget>
		</div>
	)
}