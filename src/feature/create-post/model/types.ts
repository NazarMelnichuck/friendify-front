import { z } from "zod"

export const PostFormSchema = z.object({
	content: z.string().min(1, "Enter text"),
	images: z.array(z.instanceof(File)),
})

export type PostFormType = z.TypeOf<typeof PostFormSchema>