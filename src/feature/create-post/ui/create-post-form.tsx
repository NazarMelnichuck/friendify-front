import { FC, useEffect } from "react"
import { Button, FormTextarea } from "@/shared"
import { FormProvider, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { PostFormSchema, PostFormType } from "@/feature/create-post/model/types"
import { PostDropzone } from "@/feature/create-post/ui/components/post-dropzone"
import { useCreatePostApi } from "@/feature/create-post/api/use-create-post-api"

type Props = {
	onSuccess?: () => void
};

export const CreatePostForm: FC<Props> = ({ onSuccess }) => {
	const methods = useForm<PostFormType>({
		resolver: zodResolver(PostFormSchema),
	})

	const { mutate, error, isLoading, isSuccess } = useCreatePostApi()

	useEffect(() => {
		if (isSuccess) onSuccess?.()
	}, [ isSuccess ])

	const createPost = (data: PostFormType) => {
		const formData = new FormData()

		formData.append("content", data.content)
		data.images?.forEach(image => {
			formData.append("images[]", image)
		})

		mutate(formData)
	}

	return (
		<div className="flex flex-col items-end gap-2">
			<FormProvider { ...methods }>
				<form
					className="flex flex-col gap-2 w-full"
					onSubmit={ methods.handleSubmit(createPost) }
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
					{ error &&
						<p className="text-red-500">{ error?.message }</p>
					}
					<Button
						type="submit"
						isLoading={ isLoading }
						disabled={ isLoading }
					>
						Create
					</Button>
				</form>
			</FormProvider>
		</div>
	)
}