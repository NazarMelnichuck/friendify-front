"use client"

import { FC, useState } from "react"
import { ResetPasswordForm } from "@/feature/reset-password-form"
import { useTranslations } from "next-intl"
import { MailCheck } from "lucide-react"

export const PasswordReset: FC = () => {
	const [ sendFormIsSuccess, setSendFormIsSuccess ] = useState(false)
	const t = useTranslations("UpdatePassword")

	if (!sendFormIsSuccess) {
		return (
			<div>
				<h1 className="text-base font-bold text-center mb-4">
					{ t("Text.resetPassword") }
				</h1>
				<ResetPasswordForm onSuccess={ setSendFormIsSuccess } />
			</div>
		)
	} else {
		return (
			<div className="flex flex-col items-center justify-center">
				<h1 className="text-lg">Лист надіслано</h1>
				<MailCheck className="text-white size-14" />
			</div>
		)
	}
}