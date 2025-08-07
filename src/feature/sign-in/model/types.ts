import { z } from "zod"
import { UserState } from "@/shared/stores/use-user-state"
import type { useTranslations } from "next-intl"

export const getSignInSchema = (t: ReturnType<typeof useTranslations<"Auth">>) => {
	return z
		.object({
			email: z
				.string()
				.min(1, { message: t("Form.Required.email") })
				.email({ message: t("Form.Required.emailValid") }),

			password: z
				.string()
				.min(1, { message: t("Form.Required.password") }),
		})
}

export type LoginForm = z.infer<ReturnType<typeof getSignInSchema>>

export type SignInResponse = {
	message: string
	token: string
	user: UserState
}

export type GoogleCallbackReq = {
	code: string
}
