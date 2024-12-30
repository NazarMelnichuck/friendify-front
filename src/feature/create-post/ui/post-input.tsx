import { FC } from "react"
import { Textarea } from "@/shared"

type Props = {};

export const PostInput: FC<Props> = ({}) => {
	return (
		<div>
			<Textarea
				placeholder="What's on your mind?"
				className="!text-base resize-none"
			/>
		</div>
	)
}