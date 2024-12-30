import { FC } from "react"
import { PostItem } from "@/entities/post-item"
import { PostInput } from "@/feature/create-post"
import { LikeButton } from "@/feature/like-button"

type Props = {};

export const PostsWidget: FC<Props> = ({}) => {
	return (
		<div className="flex flex-col gap-5">
			<PostInput />
			<div className="flex flex-col gap-5">
				<PostItem actions={ <LikeButton count={ 13 } /> } />
				<PostItem actions={ <LikeButton count={ 13 } /> } />
				<PostItem actions={ <LikeButton count={ 13 } /> } />
				<PostItem actions={ <LikeButton count={ 13 } /> } />
				<PostItem actions={ <LikeButton count={ 13 } /> } />
			</div>
		</div>
	)
}