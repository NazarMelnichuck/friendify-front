import { FC, useEffect } from "react"
import { Button, ErrorLabel, FormTextarea } from "@/shared"
import { FormProvider, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { getPostFormSchema, PostFormType } from "@/feature/create-post/model/types"
import { PostDropzone } from "@/feature/create-post/ui/components/post-dropzone"
import { useCreatePostApi } from "@/feature/create-post/api/use-create-post-api"
import { useTranslations } from "next-intl"

type Props = {
	onSuccess?: () => void
};

export const CreatePostForm: FC<Props> = ({ onSuccess }) => {
	const t = useTranslations("Posts")

	const schema = getPostFormSchema(t)
	const methods = useForm<PostFormType>({
		resolver: zodResolver(schema),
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
						placeholder={ t("Form.Placeholder.content") }
						className="!text-base resize-none !shadow-none"
					/>
					<PostDropzone
						name="images"
						dropLabel={ t("Form.Placeholder.Files.dropLabel") }
						dropLabelDescription={ t("Form.Placeholder.Files.dropLabelDescription") }
					/>
					{ error &&
						<ErrorLabel error={ error?.message } />
					}
					<Button
						type="submit"
						isLoading={ isLoading }
						disabled={ isLoading }
					>
						{ t("Form.submit") }
					</Button>
				</form>
			</FormProvider>
		</div>
	)
}