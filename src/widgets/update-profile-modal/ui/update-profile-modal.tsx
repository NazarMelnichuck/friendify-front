"use client"

import { FC } from "react"
import { Modal } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import { Button } from "@/shared"
import { Pencil } from "lucide-react"
import { UpdateProfileForm } from "@/feature/update-profile-form"

export const UpdateProfileModal: FC = () => {
	const [ opened, { open, close } ] = useDisclosure(false);

	return (
		<>
			<Modal
				opened={ opened }
				onClose={ close }
				title="Update profile"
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