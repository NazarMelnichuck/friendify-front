import { FC } from "react"
import { PostItem } from "@/entities/post-item"
import { PostInput } from "@/feature/create-post"
import { LikeButton } from "@/feature/like-button"
import { Divider } from "@mantine/core"

type Props = {};

const data = [
	{
		id: 1,
		user: {
			id: 123,
			username: "John Doe",
			email: "test@gmail.com",
			image: "https://picsum.photos/200/700",
			friend_status: null
		},
		images: [
			"https://picsum.photos/200/700",
			"https://picsum.photos/500/700",
			"https://picsum.photos/500/500",
			"https://picsum.photos/500/400",
		],
		content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit,\n" +
			"\t\t\t\tsed do eiusmod tempor incididunt ut labore et dolore magna aliqua.\n" +
			"\t\t\t\tUt enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip\n" +
			"\t\t\t\tex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate\n" +
			"\t\t\t\tvelit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat\n" +
			"\t\t\t\tnon proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
		created_at: "2021-09-29T14:00:00.000Z"
	}
]

export const PostsWidget: FC<Props> = ({}) => {
	return (
		<div className="flex flex-col gap-5">
			<PostInput />
			<Divider />
			<div className="flex flex-col gap-5">
				{ data.map((post) => (
					<PostItem
						data={ post }
						actions={
							<LikeButton count={ 13 } />
						}
						key={ post.user.id }
					/>
				)) }
			</div>
		</div>
	)
}