import { FC } from "react"
import { Button, FormTextarea } from "@/shared"
import { FormProvider, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { PostFormSchema, PostFormType } from "@/feature/create-post/model/types"
import { PostDropzone } from "@/feature/create-post/ui/components/post-dropzone"

export const CreatePostForm: FC = () => {
	const methods = useForm<PostFormType>({
		resolver: zodResolver(PostFormSchema),
	})

	const { handleSubmit } = methods

	const createPost = (data: PostFormType) => {
		console.log(data)
	}

	return (
		<div className="flex flex-col items-end gap-2">
			<FormProvider { ...methods }>
				<form
					className="flex flex-col gap-2"
					onSubmit={ handleSubmit(createPost) }
				>
					<FormTextarea
						name="content"
						placeholder="What's on your mind?"
						className="!text-base resize-none !shadow-none"
					/>
					<PostDropzone
						name="images"
						label="Upload images"
					/>
					<Button type="submit">Create</Button>
				</form>
			</FormProvider>
		</div>
	)
}