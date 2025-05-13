import { z } from "zod"

export const UpdateProfileSchema = z.object({
	first_name: z.string().nullable(),
	last_name: z.string().nullable(),
	status: z.string().nullable(),
	phone: z.string().nullable(),
	work: z.string().nullable(),
	birthday: z.date().optional(),
	location: z.string().optional(),
	image: z.instanceof(File).or(z.string()).nullable(),
})

export type UpdateProfileType = z.TypeOf<typeof UpdateProfileSchema>