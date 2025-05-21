"use client"

import React, { FC } from "react"
import { PostsWidget } from "@/widgets/posts-widget"
import { PostItem } from "@/entities/post-item"

export const PostInner: FC = () => {
	return (
		<PostsWidget>
			{ (post) => (
				<PostItem data={ post } />
			) }
		</PostsWidget>
	)
}