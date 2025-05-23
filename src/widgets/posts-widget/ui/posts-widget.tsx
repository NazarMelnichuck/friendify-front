"use client";

import React, { FC, Suspense, useState } from "react"
import { PostItemSkeleton } from "@/entities/post-item"
import { CreatePostModal } from "@/widgets/create-post-modal"
import { useGetPostsApi } from "@/widgets/posts-widget/api/use-get-posts-api"
import { EmptyMessage } from "@/shared"
import { CustomPagination } from "@/shared/ui/pagination/ui/pagination"
import { useSkeleton } from "@/shared/ui/skeleton"
import { Post } from "@/widgets/posts-widget/model/types"
import { useTranslations } from "next-intl"

type Props = {
	userId?: number
	isMyProfile?: boolean
	children: (post: Post) => React.ReactNode
};

export const PostsWidget: FC<Props> = ({ children, userId, isMyProfile = false }) => {
	const [ page, setPage ] = useState(1)
	const { data, isLoading } = useGetPostsApi(page, userId, isMyProfile)

	const t = useTranslations("Posts")

	const skeleton = useSkeleton({
		component: <PostItemSkeleton />,
		isLoading: isLoading,
		quantity: 4
	})

	return (
		<div className="flex flex-col gap-5">
			<CreatePostModal />
			<div className="flex flex-col gap-5 h-full">
				{ skeleton }
				{ data?.data.length ? data.data.map((post) => (
					children(post)
				)) : (
					<EmptyMessage
						children={ t("empty") }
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