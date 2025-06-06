import { z } from "zod"
import type { useTranslations } from "next-intl"

export const getResetPasswordSchema = (t: ReturnType<typeof useTranslations<"UpdatePassword">>) => {
	return z
		.object({
			email: z
				.string()
				.min(1, { message: t("Form.Required.email") })
				.email({ message: t("Form.Required.emailValid") }),
		})
}

export type ResetPasswordFormType = z.infer<ReturnType<typeof getResetPasswordSchema>>

export type ResetPasswordResponse = {
	message: string
}
