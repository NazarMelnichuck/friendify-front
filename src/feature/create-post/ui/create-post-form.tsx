import { FC } from "react"
import { Button, Textarea } from "@/shared"
import { PostDropzone } from "@/feature/create-post/ui/components/post-dropzone"

type Props = {};

export const CreatePostForm: FC<Props> = ({}) => {
	return (
		<div className="flex flex-col items-end gap-2">
			<Textarea
				placeholder="What's on your mind?"
				className="!text-base resize-none !shadow-none"
			/>
			<PostDropzone />
			<Button>Create</Button>
		</div>
	)
}