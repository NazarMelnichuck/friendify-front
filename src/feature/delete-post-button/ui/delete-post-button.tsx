import React, { FC } from "react"
import { Trash2 } from "lucide-react"
import { Button } from "@/shared"
import { useDeletePostApi } from "@/feature/delete-post-button/api/use-delete-post-api"

type Props = {
	postId: number
};

export const DeletePostButton: FC<Props> = ({ postId }) => {
	const { mutate, isLoading } = useDeletePostApi()
	return (
		<Button
			variant="ghost"
			className="hover:!text-red-500"
			onClick={ () => mutate(postId) }
			isLoading={ isLoading }
		>
			<Trash2 />
		</Button>
	)
}