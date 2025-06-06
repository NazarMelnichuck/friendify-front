import { z } from "zod"
import { UserState } from "@/shared/stores/use-user-state"
import type { useTranslations } from "next-intl"

export const getRecoverPasswordSchema = (
	t: ReturnType<typeof useTranslations<"UpdatePassword">>,
) => {
	return z
		.object({
			password: z
				.string()
				.min(1, { message: t("Form.Required.newPassword") }),

			password_confirmation: z
				.string()
				.min(1, { message: t("Form.Required.confirmNewPassword") }),
		})
		.refine((data) => data.password === data.password_confirmation, {
			message: t("Messages.passwordsDoNotMatch"),
			path: [ "password_confirmation" ],
		});
}

export type RecoverPasswordFormType = z.infer<ReturnType<typeof getRecoverPasswordSchema>>

export type RecoverPasswordResponse = {
	message: string
	token: string
	user: UserState
}
