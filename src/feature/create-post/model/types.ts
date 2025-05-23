import { z } from "zod"
import { useTranslations } from "next-intl"

export const getPostFormSchema = (
	t: ReturnType<typeof useTranslations<"Posts">>
) => {
	return z.object({
		content: z.string().min(1, t("Form.Required.content")),
		images: z.array(z.instanceof(File)).optional(),
	})
}

export type PostFormType = z.TypeOf<ReturnType<typeof getPostFormSchema>>