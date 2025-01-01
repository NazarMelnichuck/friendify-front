import { FC } from "react"
import { Button, Textarea } from "@/shared"

type Props = {};

export const PostInput: FC<Props> = ({}) => {
	return (
		<div className="flex flex-col items-end gap-2">
			<Textarea
				placeholder="What's on your mind?"
				className="!text-base resize-none"
			/>
			<Button>Post</Button>
		</div>
	)
}