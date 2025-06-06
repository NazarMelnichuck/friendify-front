import { z } from "zod"
import type { useTranslations } from "next-intl"

export const getUpdatePasswordSchema = (
	t: ReturnType<typeof useTranslations<"UpdatePassword">>,
) => {
	return z
		.object({
			old_password: z.string()
				.min(1, { message: t("Form.Required.oldPassword") }),

			new_password: z
				.string()
				.min(1, { message: t("Form.Required.newPassword") }),

			new_password_confirmation: z
				.string()
				.min(1, { message: t("Form.Required.confirmNewPassword") }),
		})
		.refine((data) => data.new_password === data.new_password_confirmation, {
			message: t("Messages.passwordsDoNotMatch"),
			path: [ "new_password_confirmation" ],
		});
}

export type UpdatePasswordFormType = z.infer<ReturnType<typeof getUpdatePasswordSchema>>