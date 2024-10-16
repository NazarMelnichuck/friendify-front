import { z } from "zod";

export const Schema = z.object({
	email: z.string().min(1, "Enter email").email("Invalid email address"),
	password: z.string(),
});

export type LoginForm = z.TypeOf<typeof Schema>

export type SignInResponse = {
	jwt: string
	user: {
		id: number
		documentId: string
		username: string
		email: string
		provider: string
		confirmed: boolean
		blocked: boolean
		createdAt: string
		updatedAt: string
		publishedAt: string
		locale: string | null
	}
}

