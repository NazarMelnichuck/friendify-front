import { z } from "zod"
import type { useTranslations } from "next-intl"

export const getRecoverPasswordSchema = (t: ReturnType<typeof useTranslations<"UpdatePassword">>) => {
	return z
		.object({
			email: z
				.string()
				.min(1, { message: t("Form.Required.email") })
				.email({ message: t("Form.Required.emailValid") }),
		})
}

export type RecoverPasswordFormType = z.infer<ReturnType<typeof getRecoverPasswordSchema>>

export type RecoverPasswordResponse = {
	token: string
}
