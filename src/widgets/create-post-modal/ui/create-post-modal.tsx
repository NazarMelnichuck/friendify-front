"use client"

import { FC } from "react"
import { CreatePostForm } from "@/feature/create-post"
import { Modal } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import { Button } from "@/shared"
import { Plus } from "lucide-react"

type Props = {};

export const CreatePostModal: FC<Props> = ({}) => {
	const [ opened, { open, close } ] = useDisclosure(false);

	return (
		<>
			<Modal
				opened={ opened }
				onClose={ close }
				title="Create post"
			>
				<CreatePostForm />
			</Modal>

			<Button
				variant="default"
				className="fixed w-12 h-12 p-2 bottom-4 right-4 rounded-full"
				onClick={ open }
			>
				<Plus />
			</Button>
		</>
	)
}