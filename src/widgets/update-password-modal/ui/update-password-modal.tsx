"use client"

import { FC } from "react"
import { Modal } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import { Button } from "@/shared"
import { useTranslations } from "next-intl"
import { KeyRound } from "lucide-react"
import { UpdatePasswordForm } from "@/feature/update-password-form"

export const UpdatePasswordModal: FC = () => {
	const [ opened, { open, close } ] = useDisclosure(false);

	const t = useTranslations("EditProfile")

	return (
		<>
			<Modal
				opened={ opened }
				onClose={ close }
				title={ t("title") }
			>
				<UpdatePasswordForm onSuccess={ close } />
			</Modal>

			<Button
				variant="outline"
				onClick={ open }
			>
				<KeyRound />
			</Button>
		</>
	)
}