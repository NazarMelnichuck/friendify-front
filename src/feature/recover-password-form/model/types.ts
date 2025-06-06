import { z, ZodTypeAny } from "zod"
import { UserState } from "@/shared/stores/use-user-state"
import type { useTranslations } from "next-intl"

export const getSignUpSchema = (
	t: ReturnType<typeof useTranslations<"Auth">>,
) => {
	return z
		.object({
			email: z
				.string()
				.min(1, { message: t("Form.Required.email") })
				.email({ message: t("Form.Required.emailValid") }),

			username: z
				.string()
				.min(1, { message: t("Form.Required.username") }),

			password: z
				.string()
				.min(1, { message: t("Form.Required.password") }),

			c_password: z
				.string()
				.min(1, { message: t("Form.Required.confirmPassword") }),
		})
		.refine((data) => data.password === data.c_password, {
			message: t("Messages.passwordsDoNotMatch"),
			path: [ "c_password" ],
		});
}

export type SignUpFormType = z.infer<ReturnType<typeof getSignUpSchema>>

export type SignUpResponse = {
	message: string
	token: string
	user: UserState
}
