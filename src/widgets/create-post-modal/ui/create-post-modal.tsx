"use client"

import { FC } from "react"
import { CreatePostForm } from "@/feature/create-post"
import { Modal } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import { Button } from "@/shared"
import { Plus } from "lucide-react"

export const CreatePostModal: FC = () => {
	const [ opened, { open, close } ] = useDisclosure(false);

	return (
		<>
			<Modal
				opened={ opened }
				onClose={ close }
				title="Create post"
			>
				<CreatePostForm onSuccess={ close } />
			</Modal>

			<Button
				variant="default"
				className="fixed w-12 h-12 p-2 bottom-24 md:bottom-4 right-4 rounded-full z-40"
				onClick={ open }
			>
				<Plus />
			</Button>
		</>
	)
}