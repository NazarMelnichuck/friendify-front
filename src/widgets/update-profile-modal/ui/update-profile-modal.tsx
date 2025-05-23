"use client"

import { FC } from "react"
import { Modal } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import { Button } from "@/shared"
import { Pencil } from "lucide-react"
import { UpdateProfileForm } from "@/feature/update-profile-form"
import { useTranslations } from "next-intl"

export const UpdateProfileModal: FC = () => {
	const [ opened, { open, close } ] = useDisclosure(false);

	const t = useTranslations("EditProfile")

	return (
		<>
			<Modal
				opened={ opened }
				onClose={ close }
				title={ t("title") }
			>
				<UpdateProfileForm onSuccess={ close } />
			</Modal>

			<Button
				variant="outline"
				onClick={ open }
			>
				<Pencil />
			</Button>
		</>
	)
}