import { z } from "zod"
import type { useTranslations } from "next-intl"

export const getRecoverPasswordSchema = (
	t: ReturnType<typeof useTranslations<"UpdatePassword">>,
) => {
	return z
		.object({
			new_password: z
				.string()
				.min(1, { message: t("Form.Required.newPassword") }),

			new_password_confirmation: z
				.string()
				.min(1, { message: t("Form.Required.confirmNewPassword") }),
		})
		.refine((data) => data.new_password === data.new_password_confirmation, {
			message: t("Messages.passwordsDoNotMatch"),
			path: [ "c_password" ],
		});
}

export type RecoverPasswordFormType = z.infer<ReturnType<typeof getRecoverPasswordSchema>>

export type RecoverPasswordResponse = {
	message: string
	token: string
}
