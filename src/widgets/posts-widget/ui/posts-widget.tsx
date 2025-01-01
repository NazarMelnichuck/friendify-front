"use client";

import { FC } from "react"
import { PostItem } from "@/entities/post-item"
import { LikeButton } from "@/feature/like-button"
import { CreatePostModal } from "@/widgets/create-post-modal"
import { useGetPostsApi } from "@/widgets/posts-widget/api/use-get-posts-api"
import { EmptyMessage } from "@/shared"

export const PostsWidget: FC = () => {
	const { data } = useGetPostsApi()

	return (
		<div className="flex flex-col gap-5">
			<CreatePostModal />
			<div className="flex flex-col gap-5">
				{ data?.data.data.length ? data.data.data.map((post) => (
					<PostItem
						data={ post }
						actions={
							<LikeButton
								id={ post.id }
								count={ post.likes }
								liked={ post.liked }
							/>
						}
						key={ post.user.id }
					/>
				)) : (
					<EmptyMessage children="Empty posts" />
				) }
			</div>
		</div>
	)
}