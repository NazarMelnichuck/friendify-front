"use client";

import { FC, Suspense, useState } from "react"
import { PostItem, PostItemSkeleton } from "@/entities/post-item"
import { LikeButton } from "@/feature/like-button"
import { CreatePostModal } from "@/widgets/create-post-modal"
import { useGetPostsApi } from "@/widgets/posts-widget/api/use-get-posts-api"
import { EmptyMessage } from "@/shared"
import { CustomPagination } from "@/shared/ui/pagination/ui/pagination"
import { useSkeleton } from "@/shared/ui/skeleton"
import { useNotificationsStore } from "@/shared/stores"

type Props = {
	userId?: number
	isMyProfile?: boolean
};

export const PostsWidget: FC<Props> = ({ userId, isMyProfile = false }) => {
	const [ page, setPage ] = useState(1)
	const { data, isLoading } = useGetPostsApi(page, userId, isMyProfile)

	const { chat } = useNotificationsStore()

	const skeleton = useSkeleton({
		component: <PostItemSkeleton />,
		isLoading: isLoading,
		quantity: 4
	})

	return (
		<div className="flex flex-col gap-5">
			<span>Total new chat: { chat.total }</span>
			<span>Total new messages on first chat: { chat.chatItems[0]?.total }</span>
			<CreatePostModal />
			<div className="flex flex-col gap-5 h-full">
				{ skeleton }
				{ data?.data.length ? data.data.map((post) => (
					<PostItem
						data={ post }
						actions={
							<LikeButton
								id={ post.id }
								count={ post.likes }
								liked={ post.liked }
							/>
						}
						key={ post.id }
					/>
				)) : (
					<EmptyMessage
						children="Here will be posts"
						className="flex justify-center items-center self-center h-full"
					/>
				) }
			</div>
			<Suspense>
				<CustomPagination
					meta={ data?.meta }
					onChange={ setPage }
				/>
			</Suspense>
		</div>
	)
}