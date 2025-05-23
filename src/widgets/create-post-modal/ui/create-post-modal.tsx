"use client"

import { FC } from "react"
import { CreatePostForm } from "@/feature/create-post"
import { Modal } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import { Button } from "@/shared"
import { Plus } from "lucide-react"
import { useTranslations } from "next-intl"

export const CreatePostModal: FC = () => {
	const [ opened, { open, close } ] = useDisclosure(false);
	const t = useTranslations("Posts")

	return (
		<>
			<Modal
				opened={ opened }
				onClose={ close }
				title={ t("Form.title") }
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