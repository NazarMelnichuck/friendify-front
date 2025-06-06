"use client"

import { FC, useState } from "react"
import { useTranslations } from "next-intl"
import { BadgeCheck } from "lucide-react"
import { RecoverPasswordForm } from "@/feature/recover-password-form"
import Link from "next/link"

type Props = {
	token: string
	email: string
}

export const PasswordRecover: FC<Props> = ({ token, email }) => {
	const [ sendFormIsSuccess, setSendFormIsSuccess ] = useState(false)
	const t = useTranslations("UpdatePassword")

	if (!sendFormIsSuccess) {
		return (
			<>
				<div>
					<h1 className="text-base font-bold text-center mb-4">
						{ t("Text.resetPassword") }
					</h1>
					<RecoverPasswordForm
						token={ token }
						email={ email }
						onSuccess={ setSendFormIsSuccess }
					/>
				</div>
				<div className="text-center">
					<span>{ t("Text.rememberedPassword") }</span>
					{ " " }
					<Link
						href="/sign-in"
						className="text-sm text-blue-500 hover:underline"
					>
						{ t("Links.signIn") }
					</Link>
				</div>
			</>
		)
	} else {
		return (
			<div className="flex flex-col items-center justify-center">
				<h1 className="text-lg">Пароль успішно оновлено!</h1>
				<BadgeCheck className="text-white size-14" />
				<div className="text-center mt-4">
					<Link
						href="/sign-in"
						className="text-sm text-blue-500 hover:underline"
					>
						{ t("Text.login") }
					</Link>
				</div>
			</div>
		)
	}
}